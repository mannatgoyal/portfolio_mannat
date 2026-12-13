import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { ArrowLeft, Gamepad2 } from "lucide-react";
import "../style/main.css";
// @ts-expect-error Legacy Three.js + Cannon.js application written in ES module JS
import Application from "../javascript/Application.js";

export default function SandboxPage() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [webglError, setWebglError] = useState<string | null>(null);
  const [controlsOpen, setControlsOpen] = useState(true);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "3D Driving Sandbox — Mannat Goyal";
    document.documentElement.classList.add("sandbox-active");
    document.body.classList.add("sandbox-active");

    let app: { destructor?: () => void } | null = null;
    const canvas = canvasRef.current;

    if (canvas) {
      try {
        app = new Application({
          $canvas: canvas,
        });
      } catch (err) {
        setWebglError(
          err instanceof Error
            ? err.message
            : "WebGL context could not be initialized in this browser."
        );
      }
    }

    return () => {
      document.documentElement.classList.remove("sandbox-active");
      document.body.classList.remove("sandbox-active");
      document.title = previousTitle;
      try {
        app?.destructor?.();
      } catch {
        // Ignore teardown errors if WebGL context was already lost
      }
    };
  }, []);

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#16161A] text-[#F7F4EE]">
      <canvas
        ref={canvasRef}
        className="canvas js-canvas"
        aria-label="Interactive 3D driving portfolio sandbox"
      />

      {/* Top HUD bar */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-20 flex items-center justify-between gap-4 p-4 sm:p-6">
        <div className="pointer-events-auto flex items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-md border border-[#F7F4EE]/20 bg-[#16161A]/90 px-3.5 py-2 font-mono text-xs uppercase tracking-wider text-[#F7F4EE] shadow-sm backdrop-blur transition-colors hover:border-[#C2410C] hover:bg-[#16161A] focus-visible:outline-2 focus-visible:outline-[#C2410C]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>
          <span className="hidden rounded-md border border-[#F7F4EE]/15 bg-[#16161A]/80 px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[#DDD6CA] sm:inline-block">
            3D WebGL Sandbox (Lazy-Loaded)
          </span>
        </div>

        <button
          type="button"
          onClick={() => setControlsOpen((prev) => !prev)}
          aria-expanded={controlsOpen}
          className="pointer-events-auto inline-flex items-center gap-2 rounded-md border border-[#F7F4EE]/20 bg-[#16161A]/90 px-3 py-2 font-mono text-xs text-[#F7F4EE] transition-colors hover:border-[#F7F4EE]/40 focus-visible:outline-2 focus-visible:outline-[#C2410C]"
        >
          <Gamepad2 className="h-3.5 w-3.5 text-[#C2410C]" aria-hidden="true" />
          <span>{controlsOpen ? "Hide Controls" : "Controls"}</span>
        </button>
      </div>

      {/* Driving controls legend */}
      {controlsOpen && !webglError && (
        <aside
          aria-label="Sandbox driving controls"
          className="fixed bottom-4 left-4 z-20 max-w-xs rounded-md border border-[#F7F4EE]/15 bg-[#16161A]/90 p-3.5 text-xs text-[#F7F4EE] shadow-md backdrop-blur sm:bottom-6 sm:left-6"
        >
          <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-[#DDD6CA]">
            Driving Controls
          </p>
          <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1.5 font-mono text-[11px]">
            <dt className="rounded border border-[#F7F4EE]/20 bg-[#111317] px-1.5 py-0.5 text-[#F7F4EE]">
              WASD / Arrows
            </dt>
            <dd className="self-center text-[#DDD6CA]">Drive &amp; steer</dd>
            <dt className="rounded border border-[#F7F4EE]/20 bg-[#111317] px-1.5 py-0.5 text-[#F7F4EE]">
              Space
            </dt>
            <dd className="self-center text-[#DDD6CA]">Handbrake</dd>
            <dt className="rounded border border-[#F7F4EE]/20 bg-[#111317] px-1.5 py-0.5 text-[#F7F4EE]">
              R
            </dt>
            <dd className="self-center text-[#DDD6CA]">Reset vehicle</dd>
          </dl>
        </aside>
      )}

      {/* WebGL fallback */}
      {webglError && (
        <div
          role="alert"
          className="fixed inset-0 z-10 flex items-center justify-center p-6"
        >
          <div className="max-w-md rounded-md border border-[#DDD6CA]/30 bg-[#111317] p-6 text-center shadow-lg">
            <h1 className="font-serif text-xl font-medium text-[#F7F4EE]">
              3D Sandbox Unavailable
            </h1>
            <p className="mt-2 text-sm text-[#DDD6CA]">{webglError}</p>
            <p className="mt-2 font-mono text-xs text-[#DDD6CA]/80">
              Hardware acceleration or WebGL2 is required for the driving sandbox.
            </p>
            <Link
              href="/work"
              className="mt-5 inline-flex items-center gap-2 rounded-md bg-[#C2410C] px-4 py-2 font-mono text-xs uppercase tracking-wider text-white transition-colors hover:bg-[#9A3412]"
            >
              Browse Engineering Index
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
