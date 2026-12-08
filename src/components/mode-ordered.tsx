"use client";

import * as React from "react";
import { useMode } from "@/lib/mode";

export type OrderedSection = {
  id: string;
  node: React.ReactNode;
};

/**
 * Renders homepage sections in the order that fits the current audience.
 * Sections are server components passed in as nodes; only their order changes,
 * so DOM order, focus order, and visual order always match.
 */
export function ModeOrdered({
  sections,
  order,
}: {
  sections: OrderedSection[];
  order: { engineer: string[]; instructor: string[] };
}) {
  const { mode } = useMode();
  const byId = new Map(sections.map((s) => [s.id, s.node]));
  const ids = order[mode].filter((id) => byId.has(id));

  return (
    <>
      {ids.map((id) => (
        <React.Fragment key={id}>{byId.get(id)}</React.Fragment>
      ))}
    </>
  );
}
