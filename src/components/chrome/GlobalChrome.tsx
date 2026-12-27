"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { A11yPanel } from "./A11yPanel";
import HelpDesk from "./HelpDesk";
import CookieConsent from "./CookieConsent";
import CustomCursor from "./CustomCursor";
import Overlays from "./Overlays";
import GridBackground from "@/components/ui/GridBackground";

export function GlobalChrome({ children }: { children: React.ReactNode }) {
  // The workspace has a bottom tab bar on small screens, so lift the floating buttons there.
  const lift = usePathname().startsWith("/app");
  return (
    <>
      <GridBackground />
      <CustomCursor />
      <div className="relative z-[1]">{children}</div>
      <div className="no-print">
        <A11yPanel lift={lift} />
        <HelpDesk lift={lift} />
        <CookieConsent />
        <Overlays />
      </div>
    </>
  );
}
