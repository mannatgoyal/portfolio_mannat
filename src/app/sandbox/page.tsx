"use client";

import dynamic from "next/dynamic";

const SandboxClient = dynamic(() => import("@/components/SandboxClient"), {
  ssr: false,
  loading: () => (
    <div className="min-h-screen bg-[#18181B] text-[#F7F2E8] flex items-center justify-center font-mono-tabular text-xs">
      Loading 3D Car Playground...
    </div>
  ),
});

export default function SandboxPage() {
  return <SandboxClient />;
}
