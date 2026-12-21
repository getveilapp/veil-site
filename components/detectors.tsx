"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Bar } from "@/components/ui";
import { detectors, groups, type Group } from "@/lib/data";

export function Detectors() {
  const [active, setActive] = useState<Group | "All">("All");
  const shown = active === "All" ? detectors : detectors.filter((d) => d.group === active);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Detector categories">
        {(["All", ...groups] as const).map((g) => (
          <button
            key={g}
            role="tab"
            aria-selected={active === g}
            onClick={() => setActive(g)}
            className={`rounded-lg border px-4 py-1.5 text-sm transition-colors ${
              active === g ? "border-accent bg-accent-bright text-accent-fg" : "border-line text-muted hover:text-fg"
            }`}
          >
            {g}
            <span className="ml-1.5 opacity-60">
              {g === "All" ? detectors.length : detectors.filter((d) => d.group === g).length}
            </span>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.ul
          key={active}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.12 }}
          className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
        >
          {shown.map((d) => (
            <li
              key={d.name}
              className="flex items-center justify-between gap-4 rounded-xl border border-line bg-card px-4 py-3"
            >
              <div className="min-w-0">
                <p className="text-sm font-medium">{d.name}</p>
                <p className="truncate font-mono text-xs leading-5 text-muted">
                  <Example text={d.example} />
                </p>
              </div>
              <span className="shrink-0 rounded border border-line px-2 py-0.5 text-xs text-muted">{d.group}</span>
            </li>
          ))}
        </motion.ul>
      </AnimatePresence>
    </div>
  );
}

/** Draws each run of • as a redaction bar of the same width. */
function Example({ text }: { text: string }) {
  return text
    .split(/(•+)/)
    .map((part, i) => (i % 2 ? <Bar key={i} style={{ width: `${part.length}ch` }} /> : part));
}
