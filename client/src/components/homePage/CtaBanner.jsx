import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "@phosphor-icons/react";
import { useAuth } from "../../hooks/useAuth";
import { motion, useTransform } from 'framer-motion';
import { useHomeChapter } from './useHomeChapter';

const CtaBanner = () => {
  const { user } = useAuth();
  const { ref, progress, spatial, reduced } = useHomeChapter();
  const echoY = useTransform(progress, [0, 0.5, 1], [18, 0, -8]);
  const echoOpacity = useTransform(progress, [0, 0.4, 1], [0.04, 0.16, 0.16]);
  return (
    <section
      ref={ref}
      aria-labelledby="home-cta-heading"
      className="home-closing"
    >
      <motion.span className="home-closing-echo" aria-hidden="true" style={{ y: spatial ? echoY : 0, opacity: reduced ? 0.12 : echoOpacity }} />
      <div data-home-reveal="up" data-home-panel="true">
        <h2
          id="home-cta-heading"
          className="font-display text-4xl font-bold leading-[1.04] tracking-[-0.04em] text-fg sm:text-5xl"
        >
          Become the engineer you want to be.
        </h2>
        <p className="mt-3 text-base">One idea. One decision. One next step.</p>
      </div>
      <Link
        data-home-reveal="up" data-home-beat="1" data-home-small="true"
        to={user ? "/my-plan" : "/register"}
        className="amber-specular-button group inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-xl px-7 py-3 text-sm font-bold"
      >
        {user ? "Open My plan" : "Get started free"}
        <ArrowRight
          aria-hidden="true"
          className="transition-transform duration-200 group-hover:translate-x-1"
        />
      </Link>
    </section>
  );
};

export default CtaBanner;
