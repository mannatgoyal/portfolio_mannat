import type { Metadata } from "next";
import "./globals.css";
import { PortfolioShell } from "@/components/PortfolioShell";

import { resolveAssetUrl } from "@/lib/assets";

export const metadata: Metadata = {
  title: "Mannat Goyal — Computer Engineer, Maker & Formula Student Manager",
  description:
    "Engineering portfolio of Mannat Goyal: AI/ML systems, research infrastructure, embedded Formula Student EV telemetry at Team Fateh, and the Cabinet of Curiosities.",
  icons: {
    icon: resolveAssetUrl("favicon.png"),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;700;800&family=IBM+Plex+Mono:wght@400;500;600;700&family=IBM+Plex+Sans:wght@400;500;600;700&family=Instrument+Serif:ital@0;1&family=Patrick+Hand&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <PortfolioShell>{children}</PortfolioShell>
      </body>
    </html>
  );
}
