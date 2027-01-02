import React from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Suspense } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ScrollToTop from "../components/ScrollToTop";
import CommandPalette from "../components/CommandPalette";
import { RouteFallback } from "../components/ui/TopProgress";
import RouteSeo from "../seo/Seo";

const MainLayout = () => {
  const { pathname } = useLocation();
  // Preserve module navigation and deliberate sidebar choices between lessons.
  // Other routes keep their existing page-entry lifecycle.
  const studyModule = /^\/(sql|lld|backend)(\/|$)/.exec(pathname)?.[1];
  return (
    <div className="relative min-h-screen flex flex-col bg-canvas text-body selection:bg-brand/25 selection:text-fg overflow-x-clip">
      <a className="skip-to-content" href="#main-content" onClick={(event) => {
        event.preventDefault();
        const main = document.getElementById('main-content');
        main?.focus({ preventScroll: true });
        main?.scrollIntoView({ behavior: 'instant', block: 'start' });
      }}>Skip to content</a>
      {/* ── LUXURY ATMOSPHERIC CANVAS (Subtle architectural grid + radial light) ── */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        {/* Subtle dot matrix grid with top radial mask */}
        <div className="absolute inset-0 bg-dot-grid radial-mask-top opacity-50" />
        
        {/* Top horizon specular arc */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1400px] h-[550px] opacity-70 transform-gpu"
          style={{
            background:
              "radial-gradient(ellipse 70% 40% at 50% 0%, color-mix(in srgb, var(--brand) 8%, transparent) 0%, color-mix(in srgb, var(--brand) 1.5%, transparent) 50%, transparent 80%)",
          }}
        />

        {/* Crisp top hairline specular separator */}
        <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-ink/[0.12] to-transparent" />
      </div>

      <RouteSeo />
      <ScrollToTop />
      <CommandPalette />
      <Navbar />
      <main id="main-content" tabIndex={-1} className="app-main flex-grow px-4 pb-4 overflow-x-clip relative z-10">
        <div key={studyModule || pathname} className={`route-enter mx-auto ${pathname === '/' || studyModule ? 'max-w-[96rem]' : 'max-w-7xl'}`}>
          <Suspense fallback={<RouteFallback />}>
            <Outlet /> {/* Render the child route pages here */}
          </Suspense>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;
