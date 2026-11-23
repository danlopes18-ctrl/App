/** Lets a scrollable dashboard host chart tooltips inside its clipping boundary so tooltips tuck underneath fixed headers. */
import {createContext, useContext} from 'react';

type ChartTooltipPortalContextValue = {
    /** Native @gorhom/portal host name rendered inside the clipping container */
    hostName: string;

    /** Web DOM container element used as the portal target and coordinate origin (null on native or before mount) */
    hostElement: HTMLElement | null;

    /** Measured width of the scoped clipping container */
    hostWidth: number;

    /** Measured height of the scoped clipping container */
    hostHeight: number;
};

const ChartTooltipPortalContext = createContext<ChartTooltipPortalContextValue | null>(null);

function useChartTooltipPortal() {
    return useContext(ChartTooltipPortalContext);
}

export {ChartTooltipPortalContext, useChartTooltipPortal};
export type {ChartTooltipPortalContextValue};
