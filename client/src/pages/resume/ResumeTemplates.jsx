import { useRef, useState } from 'react';
import { DownloadSimple, ArrowUpRight, ArrowLeft } from '@phosphor-icons/react';
import examples from '../../data/resume/examples.json';
import { templates, stages, roleOptions, externalResources } from '../../data/resume/handbook';
import { tools } from '../../data/resumeGuide';
import SelectField from '../../components/ui/SelectField';
import ResumePaper from './ResumePaper';
import { templateFile } from './resumeModel';
import styles from './Resume.module.css';

const formats = [{ value: 'docx', label: 'DOCX' }, { value: 'tex', label: 'LaTeX source' }, { value: 'md', label: 'Plain text / Markdown' }];

export default function ResumeTemplates({ initialTemplate }) {
  const [selectedId, setSelectedId] = useState(templates.some(item => item.id === initialTemplate) ? initialTemplate : 'engineering');
  const [format, setFormat] = useState('docx');
  const [stage, setStage] = useState('all');
  const [role, setRole] = useState('all');
  const [mobileLibrary, setMobileLibrary] = useState(false);
  const titleRef = useRef(null);
  const visible = templates.filter(template => (stage === 'all' || template.stages.includes(stage)) && (role === 'all' || template.roles.includes(role)));
  const selected = visible.find(template => template.id === selectedId) || visible[0];

  function selectTemplate(id) {
    setSelectedId(id);
    setMobileLibrary(false);
    if (window.matchMedia('(max-width: 560px)').matches) {
      titleRef.current?.focus({ preventScroll: true });
      titleRef.current?.scrollIntoView({ block: 'start', behavior: 'instant' });
    }
  }

  return <div className={mobileLibrary ? styles.templateLibraryOpen : styles.templateDetailOpen}>
    {!mobileLibrary && selected && <button type="button" className={styles.mobileTemplateBack} onClick={() => setMobileLibrary(true)}><ArrowLeft aria-hidden="true" /> Templates</button>}
    <h1 ref={titleRef} tabIndex={-1}><span className={styles.desktopTemplateTitle}>Free resume templates</span><span className={styles.mobileTemplateTitle}>{mobileLibrary ? 'Free resume templates' : selected?.name || 'Free resume templates'}</span></h1>
    <p className={styles.lead}><span className={styles.desktopTemplateTitle}>Choose a layout. Replace every placeholder with your own work.</span><span className={styles.mobileTemplateTitle}>{mobileLibrary ? 'Choose a layout. Replace every placeholder with your own work.' : selected?.description}</span></p>
    <div className={styles.templateLibrary}>
      <div className={styles.filters}>
        <label>Experience<SelectField options={stages} value={stage} onValueChange={setStage} aria-label="Template experience" /></label>
        <label>Role<SelectField options={roleOptions} value={role} onValueChange={setRole} aria-label="Template role" /></label>
      </div>
      <div className={styles.templateGrid}>
        {visible.map(template => <button type="button" key={template.id} aria-pressed={selected?.id === template.id} className={styles.templateCard} onClick={() => selectTemplate(template.id)}>
          <ResumePaper example={examples.find(example => example.id === template.example)} compact family={template.id} />
          <span className={styles.templateName}>{template.name}</span><span>{template.audience}</span>
        </button>)}
      </div>
    </div>
    {selected ? <section className={styles.downloadPanel} aria-label="Selected template download">
      <div className={styles.mobileTemplatePreview}><ResumePaper example={examples.find(example => example.id === selected.example)} compact family={selected.id} /><p className={styles.small}>Fictional example</p></div>
      <div className={styles.downloadDescription}><h2>{selected.name}</h2><p>{selected.description}</p><p className={styles.small}>v1.0 · 26 Dec 2026 · Original PrepStack template · MIT licence.</p></div>
      <fieldset className={styles.formatPicker}><legend>Editable format</legend>{formats.map(item => <label key={item.value}><input type="radio" name="resume-format" checked={format === item.value} onChange={() => setFormat(item.value)} />{item.label}</label>)}</fieldset>
      <div className={styles.downloadActions}>
        <a className={`amber-specular-button ${styles.primary}`} href={templateFile(selected.id, format)} download><DownloadSimple aria-hidden="true" /> Download {formats.find(item => item.value === format).label}</a>
        <a className={styles.secondary} href={templateFile(selected.id, 'pdf')} target="_blank" rel="noopener noreferrer">View sample PDF <ArrowUpRight aria-hidden="true" /></a>
      </div>
      <p className={styles.downloadNote}>Follow your college or employer’s format if required. Editable files contain placeholders; the sample PDF contains a fictional example.</p>
      <details className={styles.formatHelp}><summary>Editing instructions and format details</summary><p>Use Word or a compatible editor for DOCX, or a LaTeX editor to compile .tex. Check the final export after editing. No template guarantees ATS parsing or interviews.</p><a className={styles.textButton} href="/resume-templates/README.txt" target="_blank" rel="noopener noreferrer">Full editing instructions and licence</a></details>
    </section> : <div className={styles.empty}><p>No suggested layout matches both filters. All three can be adapted.</p><button type="button" className={styles.secondary} onClick={() => { setStage('all'); setRole('all'); }}>Show all templates</button></div>}
    <section className={styles.readingSection} id="tools"><h2>Other templates and writing resources</h2><p>External options, not endorsements or measured hiring advantages. Check their terms and privacy before entering personal details.</p>
      {[...externalResources, ...tools.map(tool => ({ name: tool.name, audience: tool.desc, url: tool.url }))].map(item => <a className={styles.resource} key={item.name} href={item.url} target="_blank" rel="noopener noreferrer"><span><strong>{item.name}</strong><span>{item.audience}</span></span><ArrowUpRight aria-hidden="true" /></a>)}
    </section>
  </div>;
}
