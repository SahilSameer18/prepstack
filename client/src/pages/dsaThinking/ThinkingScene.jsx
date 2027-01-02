import { useId } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

// Each scene is explicit authored data. A trace's prose is never parsed into a graph.
export default function ThinkingScene({ scene, selected = [], onSelect, label = 'Example representation' }) {
  const arrow = useId().replaceAll(':', '');
  const reduced = useReducedMotion();
  if (!scene) return null;
  const { kind } = scene;
  if (kind === 'sequence' || kind === 'stack') {
    const values = (scene.values || []);
    return <figure className={`dt-scene dt-scene-${kind}`} aria-label={label}>
      {scene.caption && <figcaption>{scene.caption}</figcaption>}
      <div className={`dt-sequence${scene.range ? ' dt-sequence-range' : ''}`} style={scene.range ? { '--dt-columns': values.length, '--dt-range-size': scene.range[1] - scene.range[0] } : undefined} aria-label={kind === 'stack' ? 'Stack contents' : 'Positions and values'}>{scene.range && <motion.span className="dt-trace-boundary" aria-hidden="true" initial={false} animate={{ x: `${scene.range[0] * 100}%` }} transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 300, damping: 32 }} />}{values.map((value, index) => {
        const active = selected.includes(index) || (scene.range && index >= scene.range[0] && index < scene.range[1]);
        const marker = scene.markers?.filter(item => item.index === index).map(item => item.label).join(', ');
        const contents = <><span className="dt-sequence-index">{scene.labels?.[index] ?? index}</span><strong>{String(value)}</strong>{marker && <span className="dt-sequence-marker">{marker}</span>}</>;
        return onSelect ? <button key={index} type="button" className="trace-position dt-cell" aria-pressed={selected.includes(index)} aria-label={`Position ${index}, value ${value}`} data-active={active || undefined} onClick={() => onSelect(index)}>{contents}</button>
          : <div key={index} className="trace-position dt-cell" data-active={active || undefined}>{contents}</div>;
      })}</div>
      <p className="dt-scene-note">{scene.front || (kind === 'stack' ? 'Items are shown in their stated order.' : 'Positions start at 0.')}</p>
    </figure>;
  }
  if (kind === 'table' || kind === 'grid') {
    const rows = (scene.rows || scene.cells || []);
    return <figure className="dt-scene" aria-label={label}>
      {scene.caption && <figcaption>{scene.caption}</figcaption>}
      <div className="dt-table-scroll" tabIndex={0} role="region" aria-label={label}><table>
        {scene.columns && <thead><tr>{scene.columns.map((column, i) => <th scope="col" key={i}>{column}</th>)}</tr></thead>}
        <tbody>{rows.map((row, i) => <tr key={i}>{row.map((cell, j) => <td key={j}>{String(cell)}</td>)}</tr>)}</tbody>
      </table></div>
    </figure>;
  }
  if (['graph', 'tree', 'list'].includes(kind)) {
    const nodes = (scene.nodes || []);
    const points = new Map(nodes.map((node, index) => [node.id, {
      x: node.x !== undefined ? 25 + node.x * 3.1 : kind === 'list' ? 35 + index * (280 / Math.max(1, nodes.length - 1)) : 180 + 110 * Math.cos(index / nodes.length * Math.PI * 2 - Math.PI / 2),
      y: node.y !== undefined ? 25 + node.y * 1.4 : kind === 'list' ? 90 : 95 + 65 * Math.sin(index / nodes.length * Math.PI * 2 - Math.PI / 2),
    }]));
    return <figure className="dt-scene" aria-label={label}>
      {scene.caption && <figcaption>{scene.caption}</figcaption>}
      <svg viewBox="0 0 360 200" role="img" aria-label={label}>
        <defs><marker id={arrow} markerWidth="6" markerHeight="6" refX="17" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6" fill="currentColor" /></marker></defs>
        {(scene.edges || []).map((edge, i) => {
          const from = points.get(edge.from), to = points.get(edge.to);
          if (!from || !to) return null;
          if (edge.from === edge.to) return <g key={i}><path className="dt-self-loop" d={`M ${from.x - 12} ${from.y - 16} C ${from.x - 48} ${from.y - 65}, ${from.x + 48} ${from.y - 65}, ${from.x + 12} ${from.y - 16}`} markerEnd={scene.directed ? `url(#${arrow})` : undefined} />{edge.label && <text x={from.x} y={from.y - 48}>{edge.label}</text>}</g>;
          return <g key={i}><line x1={from.x} y1={from.y} x2={to.x} y2={to.y} markerEnd={scene.directed ? `url(#${arrow})` : undefined} />{edge.label && <text x={(from.x + to.x) / 2} y={(from.y + to.y) / 2 - 7}>{edge.label}</text>}</g>;
        })}
        {nodes.map(node => { const point = points.get(node.id); return <g key={node.id}><circle cx={point.x} cy={point.y} r="20" data-active={scene.active?.includes(node.id) || undefined} data-visited={scene.visited?.includes(node.id) || undefined} /><text x={point.x} y={point.y + 5}>{node.label}</text></g>; })}
      </svg>
      <details className="dt-scene-text"><summary>Read the connections as text</summary><ul>{(scene.edges || []).map((edge, i) => <li key={i}>{nodes.find(node => node.id === edge.from)?.label ?? edge.from} {scene.directed ? '→' : '—'} {nodes.find(node => node.id === edge.to)?.label ?? edge.to}{edge.label ? ` (${edge.label})` : ''}</li>)}</ul></details>
    </figure>;
  }
  if (kind === 'intervals') {
    const items = (scene.items || []);
    const low = Math.min(0, ...items.map(item => item.start));
    const high = Math.max(low + 1, ...items.map(item => item.end));
    return <figure className="dt-scene" aria-label={label}>{scene.caption && <figcaption>{scene.caption}</figcaption>}
      <ul className="dt-intervals">{items.map(item => <li key={item.id}><span>{item.label || item.id}: {item.start} to {item.end}</span><div><span style={{ marginLeft: `${(item.start - low) / (high - low) * 100}%`, width: `${Math.max(1, (item.end - item.start) / (high - low) * 100)}%` }} /></div></li>)}</ul>
    </figure>;
  }
  return null;
}
