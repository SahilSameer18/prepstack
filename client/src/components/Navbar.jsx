import { useState, useRef, useEffect } from "react";
import {
  ArrowRight,
  List,
  SignOut,
  SquaresFour,
  User,
  X,
} from "@phosphor-icons/react";
import { NavLink, Link, useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import toast from "react-hot-toast";
import { useAuth } from "../hooks/useAuth";
import { InlineSpinner } from "../components/ui/Skeletons";
import LogoMark from "./ui/LogoMark";
import ThemeToggle from "./ui/ThemeToggle";
import SearchButton from "./ui/SearchButton";
import NavigationGroup from "./NavigationGroup";
import { NAVIGATION_GROUPS } from "../data/destinations";
import { SPRING } from "../utils/motion";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState(null);
  const navigationRef = useRef();
  const userRef = useRef();
  const mobileToggleRef = useRef();
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, handleLogout } = useAuth();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [hovered, setHovered] = useState(null);
  const calm = useReducedMotion();
  const condensed = scrolled && !calm;
  const hoverIn = (name) => (event) => {
    if (event.pointerType === "mouse") setHovered(name);
  };
  const hoverPill = (name) => (
    <AnimatePresence>
      {hovered === name && (
        <motion.span
          aria-hidden="true"
          layoutId={calm ? undefined : "navbarHover"}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={calm ? { duration: 0 } : SPRING.smooth}
          className="absolute inset-0 -z-10 rounded-lg bg-ink/[0.06]"
        />
      )}
    </AnimatePresence>
  );
  const closeNavigation = () => {
    setOpenGroup(null);
    setMobileOpen(false);
    setUserMenuOpen(false);
  };

  const toggleGroup = (name) => {
    setUserMenuOpen(false);
    setOpenGroup((current) => (current === name ? null : name));
  };

  // Back/forward and redirects close menus too, not just clicks on menu links.
  useEffect(() => {
    closeNavigation();
  }, [location]);

  const logout = async () => {
    setIsLoggingOut(true);
    try {
      await handleLogout(() =>
        navigate("/", { replace: true, flushSync: true }),
      );
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsLoggingOut(false);
    }
  };

  useEffect(() => {
    const handler = () => {
      // Separate enter/leave thresholds avoid flicker near the compact boundary.
      setScrolled((previous) => previous ? window.scrollY > 40 : window.scrollY > 96);
    };
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key !== "Escape") return;
      // A native modal handles its own Escape. Never close its navigation opener underneath it.
      if (event.defaultPrevented || event.target.closest("dialog[open]"))
        return;
      if (openGroup) {
        const container = document.getElementById(
          `navigation-${mobileOpen ? "mobile" : "desktop"}-${openGroup.toLowerCase()}`,
        )?.parentElement;
        setOpenGroup(null);
        container?.querySelector("button")?.focus();
      } else if (userMenuOpen) {
        setUserMenuOpen(false);
        userRef.current?.querySelector("button")?.focus();
      } else if (mobileOpen) {
        setMobileOpen(false);
        mobileToggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [openGroup, userMenuOpen, mobileOpen]);

  useEffect(() => {
    const handler = (e) => {
      if (e.target.closest("dialog[open]")) return;
      if (navigationRef.current && !navigationRef.current.contains(e.target))
        closeNavigation();
      if (userRef.current && !userRef.current.contains(e.target))
        setUserMenuOpen(false);
    };
    document.addEventListener("pointerdown", handler);
    return () => document.removeEventListener("pointerdown", handler);
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1280px)");
    const close = () => closeNavigation();
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);

  return (
    <nav
      ref={navigationRef}
      aria-label="Main navigation"
      onBlur={(event) => {
        if (event.relatedTarget?.closest("dialog[open]")) return;
        if (!event.currentTarget.contains(event.relatedTarget))
          closeNavigation();
      }}
      data-scrolled={scrolled || undefined}
      data-condensed={condensed || undefined}
      data-menu-expanded={!calm && (!!openGroup || userMenuOpen) || undefined}
      data-compact={condensed || undefined}
      data-menu-open={mobileOpen || undefined}
      className="floating-nav z-50"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-5">
        <div className="nav-bar-row flex items-center justify-between">
          {/* ── Logo (text only) ── */}
          <NavLink
            to="/"
            className="flex items-center gap-2.5 min-h-[44px] group"
            aria-label="PrepStack home"
          >
            <LogoMark className="w-8 h-8 shrink-0" />
            <span className="text-lg sm:text-xl font-display font-bold tracking-tight text-fg group-hover:opacity-90 transition-opacity">
              Prep<span className="text-brand">Stack</span>
            </span>
          </NavLink>

          {/* The same group component renders desktop disclosures and mobile accordions. */}
          <div
            className="hidden xl:flex items-center gap-1"
            onPointerLeave={() => setHovered(null)}
          >
            <NavLink
              to="/my-plan"
              onPointerEnter={hoverIn("/my-plan")}
              className={({ isActive }) =>
                `relative flex min-h-11 items-center rounded-lg px-3.5 text-sm font-medium transition-colors duration-300 ${isActive ? "text-brand" : "text-fg-3 hover:text-fg"}`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      aria-hidden="true"
                      layoutId={calm ? undefined : "navbarActiveIndicator"}
                      className="absolute inset-0 -z-10 rounded-lg bg-brand/12"
                      transition={calm ? { duration: 0 } : SPRING.smooth}
                    />
                  )}
                  {!isActive && hoverPill("/my-plan")}
                  My Plan
                </>
              )}
            </NavLink>
            {NAVIGATION_GROUPS.map((group) => (
              <NavigationGroup
                key={group.name}
                group={group}
                open={!mobileOpen && openGroup === group.name}
                onToggle={() => toggleGroup(group.name)}
                onClose={() => setOpenGroup(null)}
                onPointerEnter={hoverIn(group.name)}
                hoverHighlight={hoverPill(group.name)}
              />
            ))}
          </div>

          {/* ── Desktop CTA ── */}
          <div className="hidden xl:flex items-center gap-2">
            <SearchButton />
            <ThemeToggle />
            {user && (
              <NavLink
                to="/dashboard"
                className={({ isActive }) =>
                  `rounded-lg border border-ink/[0.1] px-3 py-2.5 text-sm ${isActive ? "text-brand" : "text-fg-3 hover:text-fg"}`
                }
              >
                Dashboard
              </NavLink>
            )}
            {user ? (
              <div
                className="relative"
                ref={userRef}
                onBlur={(e) => {
                  if (e.relatedTarget?.closest("dialog[open]")) return;
                  if (!e.currentTarget.contains(e.relatedTarget))
                    setUserMenuOpen(false);
                }}
              >
                <button
                  type="button"
                  aria-label="Account navigation"
                  title="Account menu"
                  aria-expanded={userMenuOpen}
                  aria-controls="navbar-account"
                  onClick={() => {
                    setOpenGroup(null);
                    setUserMenuOpen(!userMenuOpen);
                  }}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ink/[0.12] text-fg-3 hover:border-brand/50 hover:bg-ink/[0.06] transition-colors"
                >
                  <div className="w-8 h-8 rounded-full bg-brand flex items-center justify-center overflow-hidden">
                    {user.avatar ? (
                      <img
                        src={user.avatar}
                        alt=""
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.onerror = null; // prevents infinite loop
                          e.target.src = `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(user.username)}`;
                        }}
                      />
                    ) : (
                      <span className="text-on-brand text-xs font-bold">
                        {user.username?.[0]?.toUpperCase() || "U"}
                      </span>
                    )}
                  </div>
                </button>
                <AnimatePresence>
                  {userMenuOpen && (
                    <motion.div
                      id="navbar-account"
                      initial={
                        calm ? false : { opacity: 0, y: -6, scale: 0.96 }
                      }
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={
                        calm
                          ? { opacity: 0 }
                          : { opacity: 0, y: -14, scale: 0.96, transition: { type: 'tween', duration: 0.42, ease: [0.4, 0, 0.2, 1], opacity: { delay: 0.12, duration: 0.28 } } }
                      }
                      transition={calm ? { duration: 0 } : SPRING.smooth}
                      style={{ transformOrigin: "top right", top: 'calc(100% + var(--nav-dropdown-offset, 18px))', transition: 'top var(--nav-resize-duration) var(--nav-resize-ease)' }}
                      className="absolute right-0 top-[calc(100%+8px)] w-48 max-w-[calc(100vw-2rem)] max-h-[calc(100dvh-6rem)] overflow-y-auto bg-card border border-ink/[0.1] rounded-xl shadow-[0_20px_50px_color-mix(in_srgb,var(--shadow)_85%,transparent)] overflow-hidden backdrop-blur-2xl"
                    >
                      <div className="px-4 py-2.5 border-b border-ink/[0.06]">
                        <p className="text-xs font-ui text-muted uppercase tracking-wider">
                          Signed in as
                        </p>
                        <p className="text-sm font-semibold text-fg break-words">
                          {user.username}
                        </p>
                      </div>
                      <Link
                        to="/profile"
                        onClick={() => setUserMenuOpen(false)}
                        className="w-full flex items-center gap-2.5 px-4 py-3 text-sm text-fg-3 hover:text-fg hover:bg-ink/[0.04] transition-colors border-b border-ink/[0.06]"
                      >
                        <User className="text-xs text-muted" /> Profile
                      </Link>
                      <Link
                        to="/dashboard"
                        onClick={() => setUserMenuOpen(false)}
                        className="w-full flex items-center gap-2.5 px-4 py-3 text-sm text-fg-3 hover:text-fg hover:bg-ink/[0.04] transition-colors"
                      >
                        <SquaresFour className="text-xs text-muted" /> Dashboard
                      </Link>
                      <button
                        onClick={logout}
                        disabled={isLoggingOut}
                        className="w-full flex items-center justify-center gap-2 px-4 py-3 text-sm text-bad hover:bg-bad-solid/10 transition-colors disabled:opacity-50 disabled:cursor-not-allowed border-t border-ink/[0.06]"
                      >
                        {isLoggingOut ? (
                          <>
                            <InlineSpinner size={16} color="var(--bad)" />
                            <span>Signing out...</span>
                          </>
                        ) : (
                          <>
                            <SignOut /> Sign out
                          </>
                        )}
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <NavLink
                to="/login"
                className="amber-specular-button flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300"
              >
                Get Started <ArrowRight className="text-xs" />
              </NavLink>
            )}
          </div>

          {/* ── Mobile: theme + menu (WCAG 44x44px targets) ── */}
          <div className="xl:hidden flex items-center gap-1">
            <SearchButton compact />
            <ThemeToggle />
            <button
              type="button"
              ref={mobileToggleRef}
              aria-expanded={mobileOpen}
              aria-controls="navbar-mobile"
              aria-label="Toggle Navigation Menu"
              className="w-11 h-11 flex items-center justify-center rounded-xl text-fg-3 hover:text-fg hover:bg-ink/[0.06] transition-colors"
              onClick={() => {
                setOpenGroup(null);
                setMobileOpen(!mobileOpen);
              }}
            >
              <AnimatePresence mode="wait">
                {mobileOpen ? (
                  <motion.span
                    key="close"
                    initial={calm ? false : { rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={calm ? { opacity: 0 } : { rotate: 90, opacity: 0 }}
                    transition={{ duration: calm ? 0 : 0.15 }}
                  >
                    <X />
                  </motion.span>
                ) : (
                  <motion.span
                    key="open"
                    initial={calm ? false : { rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={calm ? { opacity: 0 } : { rotate: -90, opacity: 0 }}
                    transition={{ duration: calm ? 0 : 0.15 }}
                  >
                    <List />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </div>

      {/* ── Mobile Menu ── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="navbar-mobile"
            initial={calm ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={calm ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={calm ? { duration: 0 } : SPRING.smooth}
            className="xl:hidden max-h-[calc(100dvh-var(--spacing-nav-height)-2*var(--spacing-nav-inset)-2px)] overflow-y-auto overscroll-contain pb-[env(safe-area-inset-bottom)] border-t border-ink/[0.08]"
          >
            <div
              className="px-5 py-4 space-y-1"
              onClick={(event) => {
                if (event.target.closest("a")) closeNavigation();
              }}
            >
              <NavLink
                to="/my-plan"
                onClick={closeNavigation}
                className={({ isActive }) =>
                  `flex min-h-11 items-center rounded-lg px-3 text-sm font-medium ${isActive ? "bg-brand/10 text-brand" : "text-fg-3"}`
                }
              >
                My Plan
              </NavLink>
              {NAVIGATION_GROUPS.map((group) => (
                <NavigationGroup
                  key={group.name}
                  group={group}
                  mobile
                  open={mobileOpen && openGroup === group.name}
                  onToggle={() => toggleGroup(group.name)}
                  onClose={() => setOpenGroup(null)}
                />
              ))}
              <div className="pt-3 pb-1 border-t border-ink/[0.06] mt-2">
                {user ? (
                  <div className="space-y-2">
                    <Link
                      to="/profile"
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 min-h-[44px] rounded-xl text-sm font-medium text-fg-3 hover:text-fg hover:bg-ink/[0.04] transition-all"
                    >
                      <User className="text-base text-muted" />
                      Profile
                    </Link>
                    <Link
                      to="/dashboard"
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 min-h-[44px] rounded-xl text-sm font-medium text-fg-3 hover:text-fg hover:bg-ink/[0.04] transition-all"
                    >
                      <SquaresFour className="text-base text-muted" />
                      Dashboard
                    </Link>
                    <button
                      onClick={() => {
                        if (!isLoggingOut) logout();
                        setMobileOpen(false);
                      }}
                      disabled={isLoggingOut}
                      className="flex items-center justify-center gap-2 w-full py-3 min-h-[44px] rounded-xl text-sm font-medium text-bad border border-bad-solid/20 hover:bg-bad-solid/10 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isLoggingOut ? (
                        <>
                          <InlineSpinner size={16} color="var(--bad)" />
                          <span>Signing out...</span>
                        </>
                      ) : (
                        <>
                          <SignOut /> Sign out
                        </>
                      )}
                    </button>
                  </div>
                ) : (
                  <Link
                    to="/login"
                    onClick={() => setMobileOpen(false)}
                    className="amber-specular-button flex items-center justify-center gap-2 w-full py-3 min-h-[44px] rounded-xl text-sm font-semibold transition-all"
                  >
                    Get Started Free <ArrowRight />
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
