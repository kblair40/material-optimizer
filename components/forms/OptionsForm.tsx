import type { SwitchRootProps } from "@base-ui/react";
import { useCutInput } from "@/store/CutInputContext";

import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";

export const OptionsForm = () => {
    const inputs = useCutInput();

    return (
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
                    defaultValue="0.125"
                    className="h-6 w-20 text-right"
                />
            </div>
            <OptionToggle label="Fit on one sheet" onChange={checked => inputs.setOption('fitOnOneSheet', checked)} />
            <OptionToggle label="Labels" defaultChecked onChange={checked => inputs.setOption('labels', checked)} />
            <OptionToggle label="Materials" onChange={checked => inputs.setOption('materials', checked)} />
            {/* <OptionToggle label="Grain direction" onChange={checked => inputs.setOption('', checked)} /> */}
        </div>
    )
}

function OptionToggle({
    label,
    defaultChecked,
    onChange
}: {
    label: string;
    defaultChecked?: boolean;
    onChange?: SwitchRootProps['onCheckedChange']
}) {
    const id = `opt-${label.toLowerCase().replace(/\s+/g, "-")}`;
    return (
        <div className="flex items-center justify-between gap-3">
            <label htmlFor={id} className="text-sm text-foreground">
                {label}
            </label>
            <Switch id={id} defaultChecked={defaultChecked} onCheckedChange={onChange} />
        </div>
    );
}