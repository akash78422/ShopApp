import React from 'react';
import { View, StyleSheet, ViewProps } from 'react-native';
import { theme } from '../theme';

interface CardProps extends ViewProps {
    variant?: 'elevated' | 'flat';
}

const styles = {
    elevation: {
        // NativeWind doesn't handle shadow complexity well inline for cross-platform
        // retaining theme shadow usage via style prop for now using existing theme object
    }
} as const;

export const Card: React.FC<CardProps> = ({
    children,
    style,
    variant = 'elevated',
    ...props
}) => {
    return (
        <View
            className={`bg-surface rounded-2xl p-4 ${variant === 'elevated' ? 'shadow-sm' : ''}`}
            style={[
                variant === 'elevated' && theme.shadows.soft,
                style,
            ]}
            {...props}
        >
            {children}
        </View>
    );
};
