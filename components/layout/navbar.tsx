import {
  MoreVertical,
  Play,
  Save,
  SquareBottomDashedScissors
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { NavUser } from "./nav-user";
import { NavProjectTitle } from "./nav-project-title";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 h-12 shrink-0 w-full border-b border-neutral-800 bg-neutral-900 text-neutral-100">
      <div className="flex h-full items-center gap-2 px-3">
        <div className="hidden sm:flex items-center gap-2">
          <SquareBottomDashedScissors className="size-6 text-neutral-300" aria-hidden />
          <span className="text-sm font-semibold tracking-tight">
            Material Optimizer
          </span>
          <Separator
            orientation="vertical"
            className="mx-2 h-5! bg-neutral-700"
          />
        </div>

        <NavProjectTitle />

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

          <NavUser />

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
