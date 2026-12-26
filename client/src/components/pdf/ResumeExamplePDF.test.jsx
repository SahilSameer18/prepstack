import { describe, expect, it } from 'vitest';
import { renderToBuffer } from '@react-pdf/renderer';
import examples from '../../data/resume/examples.json';
import ResumeExamplePDF from './ResumeExamplePDF';

describe('actual filled resume PDF layout', () => {
  it.each(examples)('$id renders on one readable A4 page', async example => {
    const buffer = await renderToBuffer(<ResumeExamplePDF example={example} family={example.template} />);
    expect(buffer.subarray(0, 4).toString()).toBe('%PDF');
    expect(buffer.toString('latin1').match(/\/Type \/Page\b/g)).toHaveLength(1);
  });
});
