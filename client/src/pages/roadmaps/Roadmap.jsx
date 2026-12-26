import { ArrowRight, BracketsCurly, ChartBar, Cloud, Code, Cpu, DeviceMobile, HardDrives, Stack, Coffee } from '@phosphor-icons/react';
import { Link } from 'react-router-dom';
import roadmapCatalog from '../../data/roadmapDirectory.json' with { type: 'json' };
import Reveal from '../../components/ui/Reveal';

const icons = { frontend: Code, backend: HardDrives, fullstack: Stack, android: DeviceMobile, 'data-analytics': ChartBar, 'machine-learning': Cpu, dsa: BracketsCurly, 'java-spring': Coffee, 'devops-cloud': Cloud };
// Presentation order follows the approved catalogue; source/planner order is untouched.
const catalogue = ['frontend', 'backend', 'fullstack', 'java-spring', 'dsa', 'android', 'data-analytics', 'machine-learning', 'devops-cloud', 'data-engineering', 'qa-test-automation', 'ai-application-engineering', 'forward-deployed-engineering', 'cybersecurity-foundations', 'platform-sre', 'mlops-ml-engineering']
  .map(slug => roadmapCatalog.find(roadmap => roadmap.slug === slug));

export default function Roadmap() {
  return (
    <div className="relative">
      <div className="relative z-10 mx-auto max-w-6xl px-4 pb-16 text-left sm:px-6">
        <Reveal onLoad y={10}>
          <h1 className="max-w-4xl font-display text-4xl font-bold leading-[1.1] tracking-[-0.035em] text-fg sm:text-5xl">Choose what you want to build.</h1>
          <p className="mt-4 text-base leading-relaxed text-fg-3 sm:text-lg">Clear topics. A sensible order. Resources to get started.</p>
          <p className="mb-6 mt-7 border-t border-ink/15 pt-5 text-sm text-fg-3">{catalogue.length} learning paths · Free to explore</p>
        </Reveal>
        <div className="grid gap-4 md:grid-cols-2">
          {catalogue.map((roadmap, index) => {
            const Icon = icons[roadmap.slug] || Code;
            return (
              <Reveal key={roadmap.slug} y={10} delay={Math.min(index, 5) * 0.05} className="h-full">
                <Link to={`/roadmaps/${roadmap.slug}`} className="group relative flex h-full flex-col rounded-xl border border-ink/20 bg-card p-5 transition-colors hover:border-brand/50 hover:bg-brand/[0.025] sm:p-6">
                  <span aria-hidden="true" className="absolute right-5 top-5 font-code text-3xl tracking-tight text-muted/35">{String(index + 1).padStart(2, '0')}</span>
                  <Icon aria-hidden="true" size={30} className="mb-4 text-brand" />
                  <h2 className="pr-10 font-display text-xl font-semibold tracking-tight text-fg sm:text-2xl">{roadmap.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-fg-3 sm:text-base">{roadmap.desc}</p>
                  <p className="mb-5 mt-3 text-sm leading-relaxed text-muted">{roadmap.audience}</p>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-ink/10 pt-4 text-sm">
                    <span className="text-muted">{roadmap.stepCount} steps{roadmap.level ? ` · ${roadmap.level}` : ''}</span>
                    <span className="inline-flex min-h-8 items-center gap-2 font-semibold text-brand">Explore roadmap <ArrowRight aria-hidden="true" className="transition-transform group-hover:translate-x-1 motion-reduce:transform-none" /></span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </div>
  );
}
