import React, { useState, useCallback, useId, memo } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Reveal from "../ui/Reveal";
import { SPRING } from "../../utils/motion";

const TECHNICAL_FAQS = [
  {
    question: "Is PrepStack free?",
    answer: "Yes. Public learning material, sheets and roadmaps are open to read. You need a free account to save account progress and plans, and to use the Role Analyzer and Project Ideas. Some practice drafts stay only in your browser tab; each module explains what is saved.",
  },
  {
    question: "How does PrepStack differ from solving directly on LeetCode?",
    answer: "You can keep solving on LeetCode. PrepStack adds explanations of how to approach problems, curated sheets, core CS material and an optional study plan. Choose the tools that help you; you do not have to use every module.",
  },
  {
    question: "Where should I start?",
    answer: "Choose a roadmap for your goal if you need an order to follow. DSA Thinking helps you work through problem-solving decisions; the sheets give you practice. Check the prerequisites of each module. Backend Engineering assumes you have already built a basic HTTP API and used a database.",
  },
  {
    question: "How is my progress saved?",
    answer: "When you tick a problem, the page updates at once and the tick is saved to your account. If the save fails, the tick is undone and you see a message. Progress is kept for each sheet separately: ticking a problem on one sheet does not tick it on another.",
  },
  {
    question: "What does the AI project generator give me?",
    answer: "Each idea comes with a title, a short description, a feature list, a suggested tech stack, a difficulty level, an estimated time and a note on how it can look on a resume. It is a starting point written by an AI, so check it before you build on it.",
  },
  {
    question: "What happens to my data?",
    answer: "Your progress, notes and projects are tied to your account, and you can delete the account yourself to remove them. You can sign out of one device or all devices. When you use an AI feature, the text you send is shared with the AI provider that answers it. See the Privacy page for details.",
  },
];

const FAQItem = memo(({ idx, question, answer, isOpen, toggle }) => {
  const panelId = useId();
  const calm = useReducedMotion();
  return (
    <div className="border-b border-ink/[0.1]">
      <button
        type="button"
        onClick={toggle}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className="group flex min-h-[64px] w-full cursor-pointer select-none items-center justify-between gap-4 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand"
      >
        <span className="flex items-baseline gap-5 pr-3">
          <span className="font-code text-sm text-muted">{idx}</span>
          <span className="font-display text-base font-bold text-fg transition-colors group-hover:text-brand sm:text-lg">{question}</span>
        </span>
        <motion.span
          aria-hidden="true"
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={calm ? { duration: 0 } : SPRING.smooth}
          className="shrink-0 text-2xl leading-none text-muted"
        >
          +
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={panelId}
            initial={calm ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={calm ? { duration: 0 } : SPRING.smooth}
            className="overflow-hidden"
          >
            <p className="max-w-3xl pb-6 pl-10 text-sm leading-relaxed text-muted sm:pl-12 sm:text-base">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
});

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const handleToggle = useCallback((index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  }, []);

  return (
    <section aria-labelledby="home-faq-heading" className="home-section home-faq">
      <p className="font-code text-xs uppercase tracking-[0.14em] text-muted">Questions</p>
      <h2 id="home-faq-heading" className="mt-3 font-display text-4xl font-bold leading-[1.04] tracking-[-0.04em] text-fg sm:text-5xl">
        Frequently asked questions
      </h2>
      <div className="mt-8 border-t border-ink/[0.1]">
        {TECHNICAL_FAQS.map((faq, index) => (
          <Reveal key={index} y={20} delay={Math.min(index, 5) * 0.07}><FAQItem
            idx={String(index + 1).padStart(2, "0")}
            question={faq.question}
            answer={faq.answer}
            isOpen={openIndex === index}
            toggle={() => handleToggle(index)}
          /></Reveal>
        ))}
      </div>
    </section>
  );
};

export default FAQ;
