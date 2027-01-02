import LldCode from './LldCode';
import LldDiagram from './LldDiagram';
import Diagram from '../../components/notes/Diagram';

export default function LldSection({ section, visual }) {
  const body = (
    <>
      {section.paragraphs.map((text) => (
        <p key={text}>{text}</p>
      ))}

      {section.bullets && (
        <ul>
          {section.bullets.map((text) => (
            <li key={text}>{text}</li>
          ))}
        </ul>
      )}
      {visual}

      {section.table && (
        <div className="lld-table-scroll" role="region" aria-label={section.title} tabIndex={0}>
          <table>
            <thead>
              <tr>
                {section.table.headers.map((text) => (
                  <th key={text} scope="col">
                    {text}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {section.table.rows.map((row, index) => (
                <tr key={index}>
                  {row.map((text, cell) => (
                    <td key={cell}>{text}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {section.diagram && <LldDiagram diagram={section.diagram} />}
      {section.flow && <Diagram diagram={section.flow} />}

      {section.codeId && <LldCode id={section.codeId} />}
    </>
  );

  return section.reference || section.title.startsWith('Go deeper:') ? (
    <details className="lld-depth" id={section.id} tabIndex={-1}>
      <summary>{section.reference ? `Reference: ${section.title}` : section.title}</summary>
      {body}
    </details>
  ) : (
    <section className="lld-prose-section" id={section.id} tabIndex={-1}>
      <h2>{section.title}</h2>
      {body}
    </section>
  );
}

