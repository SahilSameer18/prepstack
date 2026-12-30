import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { once } from 'node:events';

test('actual loopback SSE uses event framing, resume header and cancellation cleanup', async () => {
  let disconnected;
  const closed = new Promise(resolve => { disconnected = resolve; });
  const server = createServer((request, response) => {
    assert.equal(request.headers['last-event-id'], '40');
    response.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache' });
    response.write(': heartbeat\n\nid: 41\nevent: order.updated\ndata: {"status":"ready"}\n\n');
    request.once('close', disconnected);
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const controller = new AbortController();
  try {
    const response = await fetch(`http://127.0.0.1:${server.address().port}/events`, { headers: { 'Last-Event-ID': '40' }, signal: controller.signal });
    assert.equal(response.headers.get('content-type'), 'text/event-stream');
    const reader = response.body.getReader();
    let text = '';
    while (!text.includes('data: {"status":"ready"}\n\n')) {
      const chunk = await reader.read();
      assert.equal(chunk.done, false);
      text += new TextDecoder().decode(chunk.value);
    }
    assert.match(text, /id: 41\nevent: order.updated/);
    controller.abort();
    await closed;
  } finally {
    controller.abort();
    server.closeAllConnections();
    await new Promise(resolve => server.close(resolve));
  }
});
