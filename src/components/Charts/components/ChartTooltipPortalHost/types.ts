import type ChildrenProps from '@src/types/utils/ChildrenProps';

import type {StyleProp, ViewStyle} from 'react-native';

type ChartTooltipPortalHostProps = ChildrenProps & {
    /** When true, tooltips rendered inside children are portaled into and clipped by this container */
    enabled?: boolean;

    /** Container style applied to the wrapper View */
    style?: StyleProp<ViewStyle>;
};

export default ChartTooltipPortalHostProps;
