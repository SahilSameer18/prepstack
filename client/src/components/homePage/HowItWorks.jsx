import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "@phosphor-icons/react";
import Reveal from "../ui/Reveal";

const STEPS = [
  { n: "01", title: "Tell us your goal and hours", text: "Pick a goal, your weeks and the hours you really have. It builds a day-by-day schedule." },
  { n: "02", title: "Get one plan, day by day", text: "It shows what fits before your deadline, and what does not." },
  { n: "03", title: "Tick, review, catch up", text: "Problems you solve come back for review at fixed gaps. Fall behind, pause, or change your hours: you see the new schedule before anything changes." },
];

const HowItWorks = () => (
    <section aria-labelledby="home-how-heading" className="home-section home-plan">
    <Reveal y={24}><p className="font-code text-xs uppercase tracking-[0.14em] text-muted">How it works</p></Reveal>
    <Reveal y={24} delay={0.08}><h2 id="home-how-heading" className="mt-3 max-w-3xl font-display text-4xl font-bold leading-[1.04] tracking-[-0.04em] text-fg sm:text-5xl">
        Life changes. Your plan should too.
    </h2></Reveal>
      <div className="home-plan-illustration">
        <p className="home-small-note">Illustration only · an eight-week preparation path</p>
        <ol aria-label="Eight illustrative study weeks" className="home-week-path">{Array.from({ length: 8 }, (_, index) => <li key={index}><span aria-hidden="true" />W{index + 1}</li>)}</ol>
        <div className="home-plan-notes"><p><strong>Missed a day?</strong> Preview an adjusted schedule before applying it.</p><p><strong>Already completed work?</strong> Keep the progress you have recorded.</p></div>
      </div>
      <ol className="mt-8 grid divide-y divide-ink/[0.1] lg:grid-cols-3 lg:divide-x lg:divide-y-0">
      {STEPS.map((step, i) => (
        <Reveal as="li" key={step.n} y={28} delay={i * 0.14} className="py-7 lg:px-7 lg:py-2 lg:first:pl-0 lg:last:pr-0">
          <span className="font-code text-sm text-brand">{step.n}</span>
          <p className="mt-3 font-display text-2xl font-bold tracking-tight text-fg">{step.title}</p>
          <p className="mt-2 leading-relaxed text-muted">{step.text}</p>
        </Reveal>
      ))}
    </ol>
    <Link to="/my-plan" className="group mt-8 inline-flex min-h-[44px] items-center gap-2 font-display text-sm font-bold text-brand">
      Build my study plan <ArrowRight aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1" />
    </Link>
    <p className="mt-1 text-sm text-muted">Free to preview. Sign in only when you want to save it.</p>
  </section>
);

export default HowItWorks;
