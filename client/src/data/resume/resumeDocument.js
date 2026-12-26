// Shared interpretation of existing authored lines, not generated resume claims.
export function documentLine(line, sectionTitle) {
  if (line.startsWith('- ')) return { type: 'bullet', text: line.slice(2) };
  if (['Experience', 'Projects', 'Education'].includes(sectionTitle) && line.includes(' | ')) {
    const parts = line.split(' | ');
    return { type: 'entry', text: parts[0], detail: parts.slice(1).join(' | ') };
  }
  return { type: 'body', text: line };
}
