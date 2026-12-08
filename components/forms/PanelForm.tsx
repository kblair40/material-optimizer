"use client";

import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { Trash2, GripVertical } from "lucide-react";
import { cn } from 'cn';

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useCutInput } from "@/store/CutInputContext";

type FormValues = {
  length: number;
  width: number;
  quantity: number;
  materialId?: number;
  label?: string;
};

const MATERIALS: { id: number; name: string }[] = [
  { id: 1, name: "Plywood" },
  { id: 2, name: "MDF" },
  { id: 3, name: "OSB" },
  { id: 4, name: "Melamine" },
];

type PanelFormProps = {
  panelId: number;
  className?: string;
};

export function PanelForm({ panelId, className }: PanelFormProps) {
  const { panels, options, updatePanel, removePanel } = useCutInput();
  const panel = panels.find((p) => p.id === panelId);

  const { register, control, watch } = useForm<FormValues>({
    // defaultValues: {
    //   length: panel?.length ?? 0,
    //   width: panel?.width ?? 0,
    //   quantity: panel?.quantity ?? 1,
    //   materialId: panel?.materialId,
    // },
  });

  useEffect(() => {
    const sub = watch((values) => {
      updatePanel(panelId, {
        length: Number(values.length) || 0,
        width: Number(values.width) || 0,
        quantity: Number(values.quantity) || 0,
        materialId: values.materialId,
      });
    });
    return () => sub.unsubscribe();
  }, [watch, panelId, updatePanel]);

  if (!panel) return null;

  return (
    // <form className={cn("flex items-center gap-2", className, '*:border!')}>
    <div>
      {/* <form className={cn("", className, '*:border!')}> */}
      <form className={cn("", className, '')}>
        {/* <div className="h-6" /> */}
        <GripVertical />

        <Input
          type="number"
          step="any"
          min={0}
          aria-label="Length"
          className={cn("h-6 text-right p-1", "number-input-without-step-arrows")}
          size={4}
          // className="h-6 w-20 text-right"
          {...register("length", { valueAsNumber: true })}
        />

        <Input
          type="number"
          step={.125}
          min={0}
          aria-label="Width"
          className={cn("h-6 text-right p-1", "number-input-without-step-arrows")}
          // className="h-6 w-20 text-right"
          {...register("width", { valueAsNumber: true })}
        />

        <Input
          type="number"
          step={1}
          min={1}
          aria-label="Quantity"
          className={cn("h-6 text-right p-1", "number-input-without-step-arrows")}
          // className="h-6 w-16 text-right"
          {...register("quantity", { valueAsNumber: true })}
        />

        {options.materials && (
          <Controller
            control={control}
            name="materialId"
            render={({ field }) => (
              <Select
                value={field.value != null ? String(field.value) : ""}
                onValueChange={(v) =>
                  field.onChange(v ? Number(v) : undefined)
                }
              >
                <SelectTrigger
                  aria-label="Material"
                  className={cn("h-6! w-full")}
                  size="sm"
                >
                  {/* <SelectValue placeholder="Material" /> */}
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {MATERIALS.map((m) => (
                    <SelectItem key={m.id} value={String(m.id)}>
                      {m.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
        )}

        {options.labels && (

          <Input
            aria-label="Label"
            className={cn("h-6 p-1")}
            // className="h-6 w-16 text-right"
            {...register("label")}
          />
        )}

        <div className="h-6">
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label="Remove panel"
            onClick={() => removePanel(panelId)}
            className="ml-auto h-6 p-0.5"
          >
            <Trash2 />
          </Button>
        </div>
      </form>

      <div className="fixed right-1 bottom-1 bg-white z-10000 max-w-96 overflow-x-auto max-h-96 overflow-y-auto">
        <pre>{JSON.stringify({ options, panels }, null, 2)}</pre>
      </div>
    </div>
  );
}
