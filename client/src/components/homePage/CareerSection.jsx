import { ArrowRight } from '@phosphor-icons/react';
import { Link } from 'react-router-dom';
import Reveal from '../ui/Reveal';

const TOOLS = [
  { to: '/resume', title: 'Resume Guide', text: 'Write clearly about your skills, projects and experience.', access: 'Open to read' },
  { to: '/behavioral', title: 'Behavioral Prep', text: 'Build real stories and practise explaining your decisions.', access: 'Open to read' },
  { to: '/analyzer', title: 'Role Analyzer', text: 'Compare the evidence in your resume with a job’s requirements.', access: 'Free account' },
  { to: '/ai-projects', title: 'Project Ideas', text: 'Find a starting point for a project, then review and shape it.', access: 'Free account' },
];

export default function CareerSection() {
  return <section className="home-section home-split" aria-labelledby="home-career-heading">
    <Reveal className="home-section-heading">
      <p className="home-eyebrow">Beyond the code</p>
      <h2 id="home-career-heading">Be ready for<br />the conversation.</h2>
      <p>Your work matters. Learn to explain what you built, the choices you made and what you learned.</p>
    </Reveal>
    <ul className="home-directory">{TOOLS.map(item => <li key={item.to}><Link to={item.to} className="home-directory-link home-career-link"><span><strong>{item.title}</strong><span>{item.text}</span><small>{item.access}</small></span><ArrowRight aria-hidden="true" /></Link></li>)}</ul>
  </section>;
}
