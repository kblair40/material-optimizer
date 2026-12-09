"use client";

import { Cog, Layers, PanelsTopLeft } from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useCutInput } from "@/store/CutInputContext";
import { PanelForm } from "../forms/PanelForm";
import { OptionsForm } from "../forms/OptionsForm";
import { cn } from '@/lib/utils'
import StockSheetsForm from "../forms/StockSheetsForm";

export function Inputs() {
  const inputs = useCutInput();

  const showMaterials = inputs.options.materials;
  const showLabels = inputs.options.labels;
  const panelFormRowClass = (showMaterials && showLabels) ? 'panel-form-row-with-materials-and-label' : (showMaterials || showLabels) ? 'panel-form-row-with-materials-or-label' : 'panel-form-row';


  return (
    <section
      aria-label="Inputs"
      className={cn(
        "flex h-full min-h-0 flex-col border-b border-border md:border-b-0 md:border-r",
        "md:max-w-110"
      )}
    >
      <Accordion
        defaultValue={["panels", "stock", "options"]}
        className="flex min-h-0 flex-1 flex-col divide-y divide-border"
        multiple
      >
        <AccordionItem
          value="panels"
          className="flex min-h-0 flex-col border-b-0!"
        >
          <AccordionTrigger className="px-3">
            <span className="inline-flex items-center gap-2">
              <PanelsTopLeft className="size-4 text-muted-foreground" />
              Panels
              {/* <span className="text-xs font-normal text-muted-foreground">
                (0)
              </span> */}

              {/* <span>{panelFormRowClass}</span> */}
            </span>
          </AccordionTrigger>
          <AccordionContent className="px-3 gap-y-0.5 flex flex-col">
            {/* <div className={cn(panelFormRowClass, 'text-xs font-medium', '*:border!')}> */}
            <div className={cn(panelFormRowClass, 'text-xs font-medium')}>
              <div className='w-full'></div>
              <div>Length</div>
              <div>Width</div>
              <div>Qty</div>
              {!!showMaterials && <div>Material</div>}
              {!!showLabels && <div>Label</div>}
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
              {/* <span className="text-xs font-normal text-muted-foreground">
                (0)
              </span> */}
            </span>
          </AccordionTrigger>
          {/* <AccordionContent className="px-3"> */}
          <AccordionContent className="px-3 gap-y-0.5 flex flex-col">
            <div className={cn(panelFormRowClass, 'text-xs font-medium')}>
              <div className='w-full'></div>
              <div>Length</div>
              <div>Width</div>
              <div>Qty</div>
              {!!showMaterials && <div>Material</div>}
              {!!showLabels && <div>Label</div>}
              <div></div>
            </div>

            {inputs.stockSheets.length === 0 ? (
              <div className="col-span-full flex h-32 items-center justify-center rounded-md border border-dashed border-border text-xs text-muted-foreground">
                No stock sheets added
              </div>
            ) : (
              inputs.stockSheets.map(s => {
                // return <StockSheetsForm stockSheetId={s.id} className={panelFormRowClass.replace('panel', 'ss')} key={s.id} />
                return <StockSheetsForm stockSheetId={s.id} className={panelFormRowClass} key={s.id} />
              })
            )}
            {/* <div className="flex h-24 items-center justify-center rounded-md border border-dashed border-border text-xs text-muted-foreground">
              No stock sheets added
            </div> */}
          </AccordionContent>
        </AccordionItem>

        <AccordionItem
          value="options"
          className="flex min-h-0 flex-col border-b-0!"
        >
          <AccordionTrigger className="px-3">
            <span className="inline-flex items-center gap-2">
              <Cog className="size-4 text-muted-foreground" />
              Options
            </span>
          </AccordionTrigger>
          <AccordionContent className="px-3">
            <OptionsForm />
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </section>
  );
}

