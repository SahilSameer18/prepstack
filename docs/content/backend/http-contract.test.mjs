// Actual loopback HTTP behavior for a deliberately small teaching contract.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { once } from 'node:events';
import { readFile } from 'node:fs/promises';
import { validateOrder } from './service-decisions.mjs';

function problem(response, status, title) {
  response.writeHead(status, { 'content-type': 'application/problem+json' });
  response.end(JSON.stringify({ type: 'about:blank', title, status }));
}

test('real HTTP contract: method, media type, parsing, limits, validation and safe errors', async t => {
  const contract = JSON.parse(await readFile(new URL('./orders.openapi.json', import.meta.url), 'utf8'));
  assert.equal(contract.openapi, '3.1.1');
  const expectedKeys = contract.components.schemas.OrderOutput.required.slice().sort();
  const server = createServer(async (request, response) => {
    try {
      const url = new URL(request.url, 'http://loopback.invalid');
      if (url.pathname !== '/orders') return problem(response, 404, 'Not found');
      if (request.method !== 'POST') {
        response.setHeader('allow', 'POST');
        return problem(response, 405, 'Method not allowed');
      }
      if (request.headers['content-type']?.split(';')[0].trim() !== 'application/json') return problem(response, 415, 'Use JSON');
      const chunks = []; let bytes = 0;
      for await (const chunk of request) { bytes += chunk.length; if (bytes <= 512) chunks.push(chunk); }
      if (bytes > 512) return problem(response, 413, 'Body too large');
      let parsed;
      try { parsed = JSON.parse(Buffer.concat(chunks).toString('utf8')); }
      catch { return problem(response, 400, 'Malformed JSON'); }
      let accepted;
      try { accepted = validateOrder(parsed); }
      catch { return problem(response, 422, 'Order fields are invalid'); }
      // Synthetic reference stops at the contract boundary; no product DB is used.
      response.writeHead(201, { 'content-type': 'application/json', location: '/orders/example-order' });
      response.end(JSON.stringify({ id: 'example-order', itemId: accepted.itemId, quantity: accepted.quantity }));
    } catch { problem(response, 500, 'Unexpected service error'); }
  });
  server.listen(0, '127.0.0.1'); await once(server, 'listening');
  const base = `http://127.0.0.1:${server.address().port}`;
  async function send(path, options) {
    const result = await fetch(base + path, options);
    return { status: result.status, type: result.headers.get('content-type'), allow: result.headers.get('allow'), body: await result.json() };
  }
  try {
    await t.test('normal response matches declared selected fields', async () => {
      const r = await send('/orders', { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{"itemId":"book","quantity":2}' });
      assert.equal(r.status, 201); assert.deepEqual(Object.keys(r.body).sort(), expectedKeys);
      assert.ok(contract.paths['/orders'].post.responses[String(r.status)]);
    });
    await t.test('unknown path returns a problem response', async () => {
      const r = await send('/missing'); assert.equal(r.status, 404); assert.equal(r.body.status, 404); assert.equal(r.type, 'application/problem+json');
    });
    await t.test('unsupported method includes the allowed method', async () => { const r = await send('/orders'); assert.equal(r.status, 405); assert.equal(r.allow, 'POST'); });
    await t.test('wrong media type is not silently parsed as JSON', async () => { const r = await send('/orders', { method: 'POST', body: '{}' }); assert.equal(r.status, 415); });
    await t.test('syntax failure differs from business validation', async () => {
      const opts = { method: 'POST', headers: { 'content-type': 'application/json' } };
      assert.equal((await send('/orders', { ...opts, body: '{bad}' })).status, 400);
      const r = await send('/orders', { ...opts, body: '{"itemId":"book","quantity":"2"}' }); assert.equal(r.status, 422); assert.ok(!JSON.stringify(r.body).includes('stack'));
    });
    await t.test('oversized body is rejected before retaining unlimited chunks', async () => { const r = await send('/orders', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ itemId: 'x'.repeat(600), quantity: 1 }) }); assert.equal(r.status, 413); });
  } finally { server.closeAllConnections(); await new Promise(resolve => server.close(resolve)); }
});


test('server close drains an already accepted HTTP request before completing', async () => {
  let release, arrived;
  const waiting = new Promise(resolve => { release = resolve; });
  const accepted = new Promise(resolve => { arrived = resolve; });
  const server = createServer(async (_request, response) => { arrived(); await waiting; response.end('finished'); });
  server.listen(0, '127.0.0.1'); await once(server, 'listening');
  try {
    const responsePromise = fetch(`http://127.0.0.1:${server.address().port}/work`);
    await accepted;
    let closed = false;
    const closing = new Promise(resolve => server.close(() => { closed = true; resolve(); }));
    assert.equal(closed, false);
    release();
    assert.equal(await (await responsePromise).text(), 'finished');
    await closing; assert.equal(closed, true);
  } finally { release(); server.closeAllConnections(); if (server.listening) await new Promise(resolve => server.close(resolve)); }
});
