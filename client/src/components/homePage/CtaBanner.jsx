import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "@phosphor-icons/react";
import { useAuth } from "../../hooks/useAuth";
import Reveal from "../ui/Reveal";

const CtaBanner = () => {
  const { user } = useAuth();
  return (
    <Reveal
      as="section"
      y={24}
      aria-labelledby="home-cta-heading"
      className="home-closing"
    >
      <div>
        <h2
          id="home-cta-heading"
          className="font-display text-4xl font-bold leading-[1.04] tracking-[-0.04em] text-fg sm:text-5xl"
        >
          Become the engineer you want to be.
        </h2>
        <p className="mt-3 text-base">One idea. One decision. One next step.</p>
      </div>
      <Link
        to={user ? "/my-plan" : "/register"}
        className="amber-specular-button group inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-xl px-7 py-3 text-sm font-bold"
      >
        {user ? "Open My plan" : "Get started free"}
        <ArrowRight
          aria-hidden="true"
          className="transition-transform duration-200 group-hover:translate-x-1"
        />
      </Link>
    </Reveal>
  );
};

export default CtaBanner;
