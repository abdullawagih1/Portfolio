"use client";

import * as React from "react";

/**
 * Engineer / Instructor audience mode.
 *
 * The mode lives on <html data-mode="…">. A tiny inline script (modeScript)
 * sets it before first paint from ?mode= or localStorage, so mode-specific
 * colors and content render without a flash. Components read it through
 * useMode() and change it with setMode().
 */
export type Mode = "engineer" | "instructor";

const STORAGE_KEY = "aw-mode";

export const modeScript = `(function(){try{var q=new URLSearchParams(window.location.search).get("mode");var v=q==="instructor"||q==="engineer"?q:window.localStorage.getItem("${STORAGE_KEY}");if(q==="instructor"||q==="engineer"){window.localStorage.setItem("${STORAGE_KEY}",q)}document.documentElement.setAttribute("data-mode",v==="instructor"?"instructor":"engineer")}catch(e){document.documentElement.setAttribute("data-mode","engineer")}})();`;

type ModeContextValue = { mode: Mode; setMode: (mode: Mode) => void };

const ModeContext = React.createContext<ModeContextValue>({
  mode: "engineer",
  setMode: () => {},
});

function readMode(): Mode {
  if (typeof document === "undefined") return "engineer";
  return document.documentElement.getAttribute("data-mode") === "instructor" ? "instructor" : "engineer";
}

export function ModeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setModeState] = React.useState<Mode>("engineer");

  React.useEffect(() => {
    setModeState(readMode());
  }, []);

  const setMode = React.useCallback((next: Mode) => {
    document.documentElement.setAttribute("data-mode", next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage can be unavailable (private mode); the attribute still applies.
    }
    // Keep the address shareable: /?mode=instructor opens straight into Instructor mode.
    const url = new URL(window.location.href);
    if (next === "instructor") url.searchParams.set("mode", "instructor");
    else url.searchParams.delete("mode");
    window.history.replaceState(window.history.state, "", url.toString());
    setModeState(next);
  }, []);

  const value = React.useMemo(() => ({ mode, setMode }), [mode, setMode]);
  return <ModeContext.Provider value={value}>{children}</ModeContext.Provider>;
}

export function useMode() {
  return React.useContext(ModeContext);
}
