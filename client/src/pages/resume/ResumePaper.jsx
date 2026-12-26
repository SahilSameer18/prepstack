import styles from './Resume.module.css';
import { documentLine } from '../../data/resume/resumeDocument';

// The HTML preview and static downloads use the same original fictional data.
// Small previews are decorative; readers use the full, reflowing text view.
export default function ResumePaper({ example, compact = false, family = 'classic', highlight }) {
  const Name = compact ? 'p' : 'h2';
  return (
    <div className={`${styles.paper} ${compact ? styles.paperSmall : ''} ${styles[family] || ''}`} aria-hidden={compact || undefined}>
      <Name className={styles.paperName}>{example.name}</Name>
      <p className={styles.paperContact}>{example.contact.split(' | ').slice(0, 3).join(' | ')}<br />{example.contact.split(' | ').slice(3).join(' | ')}</p>
      {example.sections.map(section => (
        <section key={section.title} className={styles.paperSection}>
          <h3>{section.title}</h3>
          {section.lines.map((line, index) => {
            const item = documentLine(line, section.title);
            return item.type === 'entry'
              ? <div key={index} className={styles.paperEntry}><strong>{item.text}</strong><span>{item.detail}</span></div>
              : <p key={index} className={`${item.type === 'bullet' ? styles.paperBullet : ''} ${line === highlight ? styles.paperHighlight : ''}`}>{item.type === 'bullet' ? '• ' : ''}{item.text}</p>;
          })}
        </section>
      ))}
    </div>
  );
}
