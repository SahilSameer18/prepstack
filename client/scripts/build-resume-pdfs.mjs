// Run from client: node scripts/build-resume-pdfs.mjs
// Uses existing Vite/React PDF packages, no server listener or provider request.
import { createServer } from 'vite';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import React from 'react';
import { renderToBuffer } from '@react-pdf/renderer';

const server = await createServer({ configFile: false, optimizeDeps: { noDiscovery: true, include: [] }, server: { middlewareMode: true }, appType: 'custom' });
try {
  const { default: ResumeExamplePDF } = await server.ssrLoadModule('/src/components/pdf/ResumeExamplePDF.jsx');
  const examples = JSON.parse(await readFile('src/data/resume/examples.json', 'utf8'));
  const templates = JSON.parse(await readFile('src/data/resume/templateContent.json', 'utf8'));
  const output = resolve('public/resume-templates');
  await mkdir(output, { recursive: true });
  for (const example of examples) {
    const buffer = await renderToBuffer(React.createElement(ResumeExamplePDF, { example, family: example.template }));
    await writeFile(resolve(output, `example-${example.id}.pdf`), buffer);
    for (const [family, template] of Object.entries(templates)) {
      if (template.example === example.id) await writeFile(resolve(output, `prepstack-${family}.pdf`), buffer);
    }
  }
  console.log('Built 4 filled fictional examples and 3 matching template preview PDFs.');
} finally {
  await server.close();
}
