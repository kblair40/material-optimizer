"use client"

import { BarChart3, Scissors } from "lucide-react";

import { useCutInput } from "@/store/CutInputContext";

export function DetailedOutput() {
  const inputs = useCutInput();

  return (
    <section
      aria-label="Detailed output"
      className="flex h-full min-h-0 flex-col"
    >
      <div className="flex min-h-0 flex-1 flex-col divide-y divide-border">
        <OutputBlock icon={<BarChart3 className="size-4" />} title="Summary">
          <p className="text-sm text-muted-foreground">
            Summary will appear after calculating.
          </p>
        </OutputBlock>
        <OutputBlock
          icon={<Scissors className="size-4" />}
          title="Cut sequence"
        >
          <p className="text-sm text-muted-foreground">
            Cut-by-cut instructions will appear after calculating.
          </p>
        </OutputBlock>
      </div>
    </section>
  );
}

function OutputBlock({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col">
      <header className="flex h-10 shrink-0 items-center gap-2 bg-muted/30 px-3">
        <span className="text-muted-foreground">{icon}</span>
        <h2 className="text-sm font-medium">{title}</h2>
      </header>
      <div className="p-3">{children}</div>
    </div>
  );
}
