import {ChartTooltipPortalContext} from '@components/Charts/context/ChartTooltipPortalContext';

import useThemeStyles from '@hooks/useThemeStyles';

import type {LayoutChangeEvent} from 'react-native';

import {PortalHost} from '@gorhom/portal';
import React, {useId, useState} from 'react';
import {View} from 'react-native';

import type ChartTooltipPortalHostProps from './types';

/** Scopes chart tooltips to a named @gorhom/portal host inside this container on native so fixed headers above it are never overlapped during scroll */
function ChartTooltipPortalHost({children, enabled = true, style}: ChartTooltipPortalHostProps) {
    const styles = useThemeStyles();
    const hostName = useId();
    const [hostSize, setHostSize] = useState({width: 0, height: 0});

    const handleLayout = (event: LayoutChangeEvent) => {
        const {width, height} = event.nativeEvent.layout;
        setHostSize((currentSize) => (currentSize.width === width && currentSize.height === height ? currentSize : {width, height}));
    };

    const contextValue = enabled
        ? {
              hostName,
              hostElement: null,
              hostWidth: hostSize.width,
              hostHeight: hostSize.height,
          }
        : null;

    return (
        <ChartTooltipPortalContext.Provider value={contextValue}>
            <View
                collapsable={false}
                onLayout={handleLayout}
                style={[style, enabled && styles.overflowHidden, enabled && styles.pRelative]}
            >
                {children}
                {enabled && <PortalHost name={hostName} />}
            </View>
        </ChartTooltipPortalContext.Provider>
    );
}

ChartTooltipPortalHost.displayName = 'ChartTooltipPortalHost';

export default ChartTooltipPortalHost;
