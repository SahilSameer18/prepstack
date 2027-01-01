import {
  BookOpenText, Bug, CaretDown, ChatCircle, Code, Cpu, Database,
  FileText, HardDrives, MapTrifold, Target, TreeStructure,
} from "@phosphor-icons/react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { activeNavigationGroup, isDestinationActive } from "../data/destinations";
import { SPRING, TWEEN, NAV_PANEL_EXIT } from "../utils/motion";

const LINK_ICONS = {
  "/dsa/thinking": BookOpenText,
  "/dsa": Code,
  "/notes": BookOpenText,
  "/roadmaps": MapTrifold,
  "/sql": Database,
  "/lld": TreeStructure,
  "/backend": HardDrives,
  "/dsa/practice": Code,
  "/sql/practice": Database,
  "/lld/practice": TreeStructure,
  "/backend/practice": HardDrives,
  "/analyzer": Target,
  "/ai-projects": Cpu,
  "/behavioral": ChatCircle,
  "/resume": FileText,
  DebugLab: Bug,
};

// Desktop disclosures and mobile accordions share destinations and availability labels.
export default function NavigationGroup({ group, open, onToggle, onClose, mobile = false, onPointerEnter, hoverHighlight }) {
  const { pathname } = useLocation();
  const calm = useReducedMotion();
  const id = `navigation-${mobile ? "mobile" : "desktop"}-${group.name.toLowerCase()}`;
  const active = activeNavigationGroup(pathname) === group.name;
  const available = group.links.filter(link => link.to);
  const upcoming = group.links.filter(link => !link.to);

  function renderItem(link) {
    const Icon = LINK_ICONS[link.to || link.label];
    const content = <>
      {Icon && <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-ink/[0.08] bg-ink/[0.05] text-muted transition-all group-hover:bg-brand/10 group-hover:text-brand"><Icon aria-hidden="true" /></span>}
      <span className="min-w-0 flex-1">
        <span className="flex items-center justify-between gap-3">
          <span>{link.label}</span>
          {link.preview && <span className="rounded-md border border-brand/40 px-1.5 py-0.5 text-xs text-brand">Preview</span>}
        </span>
        {link.description && <span className="mt-1 block text-xs leading-relaxed text-muted">{link.description}</span>}
      </span>
    </>;
    const classes = "group flex items-start gap-3 rounded-lg px-3 py-3 text-sm";
    return link.to ? (
      <Link key={link.label} to={link.to} onClick={onClose}
        aria-current={isDestinationActive(pathname, link.to) ? "page" : undefined}
        className={`${classes} transition-all duration-200 ${isDestinationActive(pathname, link.to) ? "bg-brand/10 text-brand" : "text-fg-2 hover:bg-ink/[0.05] hover:text-fg"}`}>
        {content}
      </Link>
    ) : <div key={link.label} className={`${classes} text-muted`}>{content}</div>;
  }

  return (
    <div className={mobile ? "" : "relative"} onBlur={event => {
      // Search temporarily owns focus; keep its opener mounted for focus restoration.
      if (event.relatedTarget?.closest('dialog[open]')) return;
      if (!event.currentTarget.contains(event.relatedTarget)) onClose();
    }}>
      <button type="button" aria-expanded={open} aria-controls={id} onClick={onToggle} onPointerEnter={onPointerEnter}
        className={`relative flex min-h-11 items-center justify-between gap-1.5 rounded-lg px-3.5 text-sm font-medium transition-colors duration-300 ${mobile ? "w-full" : ""} ${active ? "text-brand" : open ? "bg-ink/[0.08] text-fg" : "text-fg-3 hover:text-fg"}`}>
        {active && !mobile && <motion.span aria-hidden="true" layoutId={calm ? undefined : "navbarActiveIndicator"} className="absolute inset-0 -z-10 rounded-lg bg-brand/12" transition={SPRING.smooth} />}
        {active && mobile && <span aria-hidden="true" className="absolute inset-0 -z-10 rounded-lg bg-brand/10" />}
        {!active && !open && hoverHighlight}
        {group.name}<motion.span aria-hidden="true" animate={{ rotate: open ? 180 : 0 }} transition={{ duration: calm ? 0 : 0.2 }}><CaretDown className="text-xs" /></motion.span>
      </button>
      {/* A short tween separates group expansion from the outer drawer's spring. */}
      <AnimatePresence initial={mobile ? false : undefined}>
      {open && (
        <motion.div id={id}
          initial={calm ? false : mobile ? { height: 0, opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
          animate={mobile ? { height: 'auto', opacity: 1 } : { opacity: 1, y: 0, scale: 1, rotate: calm ? 0 : [-2.2, 1.3, -0.5, 0] }}
          exit={calm ? { opacity: 0 } : mobile ? { height: 0, opacity: 0, transition: { height: { ...TWEEN.medium, duration: 0.36 }, opacity: { delay: 0.1, duration: 0.26 } } } : NAV_PANEL_EXIT}
          transition={calm ? { duration: 0 } : mobile ? { height: { ...TWEEN.medium, duration: 0.36 }, opacity: { duration: 0.22 } } : { ...SPRING.dropdown, opacity: { duration: 0.22 }, rotate: { duration: 0.8, times: [0, 0.4, 0.7, 1], ease: 'easeInOut' } }}
          style={mobile ? undefined : { transformOrigin: "top center", top: 'calc(100% + var(--nav-dropdown-offset, 18px))', transition: 'top var(--nav-resize-duration) var(--nav-resize-ease)' }}
          className={mobile ? "ml-3 overflow-hidden border-l border-ink/[0.1]" : "absolute left-1/2 top-[calc(100%+8px)] max-h-[calc(100dvh-6rem)] w-72 -translate-x-1/2 overflow-y-auto overscroll-contain rounded-2xl border border-ink/[0.1] bg-card p-2 shadow-[0_20px_50px_color-mix(in_srgb,var(--shadow)_85%,transparent)] backdrop-blur-2xl"}>
          <div className={mobile ? 'p-1' : undefined}>
          {available.map(renderItem)}
          {upcoming.length > 0 && <section aria-label={`Upcoming in ${group.name}`} className={available.length ? "mt-2 border-t border-ink/[0.08] pt-3" : "pt-1"}>
            <p className="px-3 pb-1 text-xs font-semibold uppercase tracking-wider text-muted">Upcoming</p>
            {upcoming.map(renderItem)}
          </section>}
          </div>
        </motion.div>
      )}
      </AnimatePresence>
    </div>
  );
}
