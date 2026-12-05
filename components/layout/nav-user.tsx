import { Fragment } from 'react';
import { ChevronDown, Sparkles, Settings } from "lucide-react";

import { Button } from '@/components/ui/button';

export async function NavUser() {
    return (
        <Fragment>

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
        </Fragment>
    );
}
