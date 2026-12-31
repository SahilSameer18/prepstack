// Paragraphs are a view of the original text, never rewritten lesson content.
export function readingParagraphs(text) {
  if (!text) return [];
  return String(text).split(/\n\s*\n/).flatMap(block => {
    // Preserve author-formatted lists, indentation and unclassified legacy examples.
    if (block.includes('\n') || block.length < 360 || !Intl.Segmenter) return [block];
    const sentences = [...new Intl.Segmenter('en', { granularity: 'sentence' }).segment(block)].map(item => item.segment);
    const paragraphs = [];
    let current = '';
    for (const sentence of sentences) {
      if (current.length >= 180 && current.length + sentence.length > 360
        && /\s$/.test(current) && (current.match(/`/g) || []).length % 2 === 0) {
        paragraphs.push(current.trim());
        current = '';
      }
      current += sentence;
    }
    if (current) paragraphs.push(current.trim());
    return paragraphs;
  });
}

export function textSignature(text) {
  let hash = 2166136261;
  for (let i = 0; i < text.length; i++) hash = Math.imul(hash ^ text.charCodeAt(i), 16777619);
  return (hash >>> 0).toString(16);
}
