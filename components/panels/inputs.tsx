"use client";

import { Fragment } from "react";
import { Cog, Layers, PanelsTopLeft } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { useCutInput } from "@/store/CutInputContext";
import { PanelForm } from "../forms/PanelForm";
import { cn } from '@/lib/utils'
import { cva, type VariantProps } from "class-variance-authority";

const panelRowClasses = cva("grid", {
  variants: {
    // intent: {
    //   primary: "bg-blue-600 text-white hover:bg-blue-500",
    //   secondary: "bg-gray-100 text-gray-900 hover:bg-gray-200",
    // },
    withMaterials: {
      true: 'grid-rows-[20px_48px_48px_32px_64px_64px_64px]',
      false: 'grid-rows-[20px_48px_48px_32px_64px_64px]'
    }
  },
  defaultVariants: {
    // intent: "primary",
    // size: "md",
  },
  // compoundVariants: {

  // }

});

// export const panelRowClasses = cn(
//   'grid',
//   'grid-rows-[20px_48px_48px_32px_]'
// )

export function Inputs() {
  const inputs = useCutInput();

  const showMaterials = inputs.options.materials;
  const panelFormRowClass = showMaterials ? 'panel-form-row-with-materials' : 'panel-form-row';

  return (
    <section
      aria-label="Inputs"
      className="flex h-full min-h-0 flex-col border-b border-border md:border-b-0 md:border-r"
    >
      <Accordion
        defaultValue={["panels", "stock", "options"]}
        className="flex min-h-0 flex-1 flex-col divide-y divide-border"
      >
        <AccordionItem
          value="panels"
          className="flex min-h-0 flex-col !border-b-0"
        >
          <AccordionTrigger className="px-3">
            <span className="inline-flex items-center gap-2">
              <PanelsTopLeft className="size-4 text-muted-foreground" />
              Panels
              <span className="text-xs font-normal text-muted-foreground">
                (0)
              </span>
            </span>
          </AccordionTrigger>
          <AccordionContent className="px-3 gap-y-0.5 flex flex-col">
            <div className={cn(panelFormRowClass, '*:border!')}>
              <div className='w-full'></div>
              <div>Length</div>
              <div>Width</div>
              <div>Qty</div>
              {!!showMaterials && <div>Material</div>}
              <div>Label</div>
              <div></div>
            </div>

            {inputs.panels.length === 0 ? (
              <div className="col-span-full flex h-32 items-center justify-center rounded-md border border-dashed border-border text-xs text-muted-foreground">
                No panels added
              </div>
            ) : (
              inputs.panels.map(p => {
                return <PanelForm panelId={p.id} className={panelFormRowClass} key={p.id} />
              })
            )}
          </AccordionContent>
        </AccordionItem>

        <AccordionItem
          value="stock"
          className="flex min-h-0 flex-col border-b-0!"
        >
          <AccordionTrigger className="px-3">
            <span className="inline-flex items-center gap-2">
              <Layers className="size-4 text-muted-foreground" />
              Stock sheets
              <span className="text-xs font-normal text-muted-foreground">
                (0)
              </span>
            </span>
          </AccordionTrigger>
          <AccordionContent className="px-3">
            <div className="flex h-24 items-center justify-center rounded-md border border-dashed border-border text-xs text-muted-foreground">
              No stock sheets added
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem
          value="options"
          className="flex min-h-0 flex-col !border-b-0"
        >
          <AccordionTrigger className="px-3">
            <span className="inline-flex items-center gap-2">
              <Cog className="size-4 text-muted-foreground" />
              Options
            </span>
          </AccordionTrigger>
          <AccordionContent className="px-3">
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-3">
                <label
                  htmlFor="kerf"
                  className="text-sm text-foreground"
                >
                  Kerf (cut width)
                </label>
                <Input
                  id="kerf"
                  defaultValue="0.13"
                  className="h-8 w-20 text-right"
                />
              </div>
              <OptionToggle label="Fit on one sheet" />
              <OptionToggle label="Labels" defaultChecked />
              <OptionToggle label="Materials" />
              <OptionToggle label="Edge banding" />
              <OptionToggle label="Grain direction" />
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </section>
  );
}

function OptionToggle({
  label,
  defaultChecked,
}: {
  label: string;
  defaultChecked?: boolean;
}) {
  const id = `opt-${label.toLowerCase().replace(/\s+/g, "-")}`;
  return (
    <div className="flex items-center justify-between gap-3">
      <label htmlFor={id} className="text-sm text-foreground">
        {label}
      </label>
      <Switch id={id} defaultChecked={defaultChecked} />
    </div>
  );
}
