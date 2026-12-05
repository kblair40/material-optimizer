"use client";

import { Ruler } from "lucide-react";

import { useCutInput } from "@/store/CutInputContext";

export function VisualizedCuts() {
  const inputs = useCutInput();
  
  return (
    <section
      aria-label="Visualized cuts"
      className="flex h-full min-h-0 flex-col"
    >
      <header className="flex h-10 shrink-0 items-center gap-2 border-b border-border bg-muted/30 px-3">
        <Ruler className="size-4 text-muted-foreground" />
        <h2 className="text-sm font-medium">Visualized cuts</h2>
      </header>
      <div className="flex min-h-0 flex-1 items-center justify-center p-6 text-sm text-muted-foreground">
        Cut visualization will render here
      </div>
    </section>
  );
}
