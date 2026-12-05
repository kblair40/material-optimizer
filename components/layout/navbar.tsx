import {
  ChevronDown,
  MoreVertical,
  Play,
  Save,
  Settings,
  Sparkles,
  Square,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 h-12 shrink-0 w-full border-b border-neutral-800 bg-neutral-900 text-neutral-100">
      <div className="flex h-full items-center gap-2 px-3">
        <div className="hidden sm:flex items-center gap-2">
          <Square className="size-4 text-neutral-300" aria-hidden />
          <span className="text-sm font-semibold tracking-tight">
            CutList Optimizer
          </span>
          <Separator
            orientation="vertical"
            className="mx-2 !h-5 bg-neutral-700"
          />
        </div>

        <div className="flex min-w-0 items-center gap-1 text-sm text-neutral-300">
          <span className="truncate">kids-kitchen-tower</span>
        </div>

        <div className="ml-auto flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            className="hidden sm:inline-flex text-neutral-100 hover:bg-neutral-800 hover:text-neutral-100"
          >
            <Play />
            Calculate
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="hidden sm:inline-flex text-neutral-100 hover:bg-neutral-800 hover:text-neutral-100"
          >
            <Save />
            Save
          </Button>

          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Settings"
            className="text-neutral-100 hover:bg-neutral-800 hover:text-neutral-100"
          >
            <Settings />
          </Button>

          <Button
            variant="default"
            size="sm"
            className="hidden sm:inline-flex bg-amber-500 text-neutral-900 hover:bg-amber-400"
          >
            <Sparkles />
            Upgrade
          </Button>

          <div className="ml-1 flex items-center">
            <div
              className="flex size-7 items-center justify-center rounded-full bg-orange-500 text-xs font-semibold text-white"
              aria-hidden
            >
              K
            </div>
            <ChevronDown className="hidden sm:inline size-3.5 text-neutral-400" />
          </div>

          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="More"
            className="text-neutral-100 hover:bg-neutral-800 hover:text-neutral-100"
          >
            <MoreVertical />
          </Button>
        </div>
      </div>
    </header>
  );
}
