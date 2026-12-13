import { lazy, Suspense, useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { Link, Route, Router, Switch, useLocation } from "wouter";
import { SiteHeader } from "./components/SiteHeader";
import { SiteFooter } from "./components/SiteFooter";
import { CommandPalette } from "./components/CommandPalette";
import { HomePage } from "./pages/HomePage";
import { WorkIndexPage } from "./pages/WorkIndexPage";
import { CaseStudyPage } from "./pages/CaseStudyPage";
import { ResearchPage } from "./pages/ResearchPage";
import { LeadershipPage } from "./pages/LeadershipPage";
import { WritingPage } from "./pages/WritingPage";
import { AboutPage } from "./pages/AboutPage";
import { ResumePage } from "./pages/ResumePage";

const LazySandboxPage = lazy(() => import("./pages/SandboxPage"));

const ROUTE_TITLES: Record<string, string> = {
  "/": "Mannat Goyal — Systems, AI/ML & Automotive Engineering Portfolio",
  "/work": "Work Index — Mannat Goyal",
  "/research": "Research & Publications — Mannat Goyal",
  "/leadership": "Engineering Leadership & Team Fateh — Mannat Goyal",
  "/writing": "Writing & Technical Notes — Mannat Goyal",
  "/about": "About — Mannat Goyal",
  "/resume": "Resume — Mannat Goyal",
  "/sandbox": "3D Driving Sandbox — Mannat Goyal",
};

function SandboxFallback() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#16161A] px-6 text-center text-[#F7F4EE]">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#C2410C] border-t-transparent" />
      <p className="mt-4 font-mono text-xs uppercase tracking-wider text-[#DDD6CA]">
        Loading WebGL + Cannon.js Physics Sandbox…
      </p>
    </div>
  );
}

function NotFoundPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
      <p className="font-mono text-xs uppercase tracking-wider text-[#C2410C]">
        404 · Route Not Found
      </p>
      <h1 className="mt-3 font-serif text-3xl font-medium tracking-tight text-[#16161A] sm:text-4xl">
        This documentation page does not exist.
      </h1>
      <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4A4A52]">
        Check the URL or use the navigation index and command palette (Cmd/Ctrl+K)
        to jump directly to a case study, research artifact, or section.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/"
          className="inline-flex items-center rounded-md bg-[#16161A] px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-[#F7F4EE] transition-colors hover:bg-[#C2410C]"
        >
          Return Home
        </Link>
        <Link
          href="/work"
          className="inline-flex items-center rounded-md border border-[#DDD6CA] bg-white px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-[#16161A] transition-colors hover:border-[#16161A]"
        >
          Explore /work
        </Link>
      </div>
    </section>
  );
}

function PortfolioShell() {
  const [location] = useLocation();
  const [paletteOpen, setPaletteOpen] = useState(false);

  const isSandbox = location === "/sandbox" || location.startsWith("/sandbox/");

  // Keep document title synchronized on top-level routes
  useEffect(() => {
    if (ROUTE_TITLES[location]) {
      document.title = ROUTE_TITLES[location];
    }
  }, [location]);

  // Scroll to top on navigation (unless hash is targeted)
  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [location]);

  // Global keyboard shortcuts: Cmd/Ctrl+K and '/' outside text inputs
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((prev) => !prev);
        return;
      }

      if (
        event.key === "/" &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.altKey &&
        !isSandbox
      ) {
        const target = event.target as HTMLElement | null;
        const tagName = target?.tagName;
        if (
          tagName === "INPUT" ||
          tagName === "TEXTAREA" ||
          tagName === "SELECT" ||
          target?.isContentEditable
        ) {
          return;
        }
        event.preventDefault();
        setPaletteOpen(true);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isSandbox]);

  if (isSandbox) {
    return (
      <main id="main-content" className="min-h-screen">
        <Suspense fallback={<SandboxFallback />}>
          <LazySandboxPage />
        </Suspense>
      </main>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#faf9f6] text-[#141417]">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <SiteHeader onOpenPalette={() => setPaletteOpen(true)} />

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <Switch>
          <Route path="/" component={HomePage} />
          <Route path="/work" component={WorkIndexPage} />
          <Route path="/work/:slug" component={CaseStudyPage} />
          <Route path="/research" component={ResearchPage} />
          <Route path="/leadership" component={LeadershipPage} />
          <Route path="/writing" component={WritingPage} />
          <Route path="/about" component={AboutPage} />
          <Route path="/resume" component={ResumePage} />
          <Route>{() => <NotFoundPage />}</Route>
        </Switch>
      </main>

      <SiteFooter />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
      />
    </div>
  );
}

export default function App() {
  const routerBase = import.meta.env.BASE_URL.replace(/\/$/, "");

  return (
    <MotionConfig reducedMotion="user">
      <Router base={routerBase}>
        <PortfolioShell />
      </Router>
    </MotionConfig>
  );
}
