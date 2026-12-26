"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Gamepad2 } from "lucide-react";
import "@/style/main.css";
import Application from "@/javascript/Application.js";

export default function SandboxClient() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [webglError, setWebglError] = useState<string | null>(null);
  const [controlsOpen, setControlsOpen] = useState(true);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "3D Car Playground — Mannat Goyal";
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
            : "WebGL context could not be initialized in this browser.",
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
    <div className="relative h-screen w-screen overflow-hidden bg-[#18181B] text-[#F7F2E8]">
      <canvas
        ref={canvasRef}
        className="canvas js-canvas"
        aria-label="Interactive 3D driving portfolio playground"
      />

      {/* Top HUD bar */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-20 flex items-center justify-between gap-4 p-4 sm:p-6">
        <div className="pointer-events-auto flex items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-md border-[2px] border-[#F7F2E8]/30 bg-[#18181B]/90 px-3.5 py-2 font-mono-tabular text-xs uppercase tracking-wider text-[#F7F2E8] shadow-sm backdrop-blur transition-colors hover:border-[#FF6B4A]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>
          <span className="hidden rounded-md border border-[#F7F2E8]/20 bg-[#18181B]/80 px-2.5 py-1.5 font-mono-tabular text-[11px] uppercase tracking-wider text-[#C8F27A] sm:inline-block">
            3D WebGL Playground
          </span>
        </div>

        <button
          type="button"
          onClick={() => setControlsOpen((prev) => !prev)}
          aria-expanded={controlsOpen}
          className="pointer-events-auto inline-flex items-center gap-2 rounded-md border-[2px] border-[#F7F2E8]/30 bg-[#18181B]/90 px-3 py-2 font-mono-tabular text-xs text-[#F7F2E8] transition-colors hover:border-[#C8F27A] cursor-pointer"
        >
          <Gamepad2 className="h-3.5 w-3.5 text-[#FF6B4A]" aria-hidden="true" />
          <span>{controlsOpen ? "Hide Controls" : "Controls"}</span>
        </button>
      </div>

      {/* Driving controls legend */}
      {controlsOpen && !webglError && (
        <aside
          aria-label="Sandbox driving controls"
          className="fixed bottom-4 left-4 z-20 max-w-xs rounded-md border-[2px] border-[#F7F2E8]/25 bg-[#18181B]/90 p-3.5 text-xs text-[#F7F2E8] shadow-md backdrop-blur sm:bottom-6 sm:left-6"
        >
          <p className="mb-2 font-mono-tabular text-[11px] uppercase tracking-wider text-[#C8F27A]">
            Driving Controls
          </p>
          <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1.5 font-mono-tabular text-[11px]">
            <dt className="rounded border border-[#F7F2E8]/25 bg-[#27272A] px-1.5 py-0.5 text-[#F7F2E8]">
              WASD / Arrows
            </dt>
            <dd className="self-center text-[#E4E4E7]">Drive &amp; steer</dd>
            <dt className="rounded border border-[#F7F2E8]/25 bg-[#27272A] px-1.5 py-0.5 text-[#F7F2E8]">
              Space
            </dt>
            <dd className="self-center text-[#E4E4E7]">Handbrake</dd>
            <dt className="rounded border border-[#F7F2E8]/25 bg-[#27272A] px-1.5 py-0.5 text-[#F7F2E8]">
              R
            </dt>
            <dd className="self-center text-[#E4E4E7]">Reset vehicle</dd>
          </dl>
        </aside>
      )}

      {/* WebGL fallback */}
      {webglError && (
        <div
          role="alert"
          className="fixed inset-0 z-10 flex items-center justify-center p-6"
        >
          <div className="max-w-md rounded-xl border-[3px] border-[#F7F2E8] bg-[#18181B] p-6 text-center shadow-lg">
            <h1 className="font-display text-xl font-bold text-[#F7F2E8]">
              3D Playground Unavailable
            </h1>
            <p className="mt-2 text-sm text-[#E4E4E7]">{webglError}</p>
            <Link
              href="/work"
              className="mt-5 inline-flex items-center gap-2 rounded-md bg-[#FF6B4A] px-4 py-2 font-mono-tabular text-xs uppercase tracking-wider text-white"
            >
              Browse Engineering Index
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
