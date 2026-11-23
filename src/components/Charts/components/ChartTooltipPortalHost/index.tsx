import {ChartTooltipPortalContext} from '@components/Charts/context/ChartTooltipPortalContext';

import useThemeStyles from '@hooks/useThemeStyles';

import type {ComponentRef} from 'react';
import type {LayoutChangeEvent} from 'react-native';

import React, {useId, useState} from 'react';
import {View} from 'react-native';

import type ChartTooltipPortalHostProps from './types';

/** Scopes chart tooltips to this container on web so fixed headers above it are never overlapped during scroll */
function ChartTooltipPortalHost({children, enabled = true, style}: ChartTooltipPortalHostProps) {
    const styles = useThemeStyles();
    const hostName = useId();
    const [hostElement, setHostElement] = useState<HTMLElement | null>(null);
    const [hostSize, setHostSize] = useState({width: 0, height: 0});

    const handleHostRef = (node: ComponentRef<typeof View> | null) => {
        const nextElement = (node as unknown as HTMLElement | null) ?? null;
        setHostElement((currentElement) => (currentElement === nextElement ? currentElement : nextElement));
    };

    const handleLayout = (event: LayoutChangeEvent) => {
        const {width, height} = event.nativeEvent.layout;
        setHostSize((currentSize) => (currentSize.width === width && currentSize.height === height ? currentSize : {width, height}));
    };

    const contextValue = enabled
        ? {
              hostName,
              hostElement,
              hostWidth: hostSize.width,
              hostHeight: hostSize.height,
          }
        : null;

    return (
        <ChartTooltipPortalContext.Provider value={contextValue}>
            <View
                ref={handleHostRef}
                onLayout={handleLayout}
                style={[style, enabled && styles.overflowHidden, enabled && styles.pRelative]}
            >
                {children}
            </View>
        </ChartTooltipPortalContext.Provider>
    );
}

ChartTooltipPortalHost.displayName = 'ChartTooltipPortalHost';

export default ChartTooltipPortalHost;
