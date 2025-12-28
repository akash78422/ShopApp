import React from 'react';
import { TouchableOpacity, ActivityIndicator, TouchableOpacityProps, ViewStyle } from 'react-native';
import { Text } from './Text';
import LinearGradient from 'react-native-linear-gradient';
import { theme } from '../theme';

interface ButtonProps extends TouchableOpacityProps {
    title: string;
    variant?: 'primary' | 'secondary' | 'glass';
    loading?: boolean;
    style?: ViewStyle;
}

export const Button: React.FC<ButtonProps> = ({
    title,
    variant = 'primary',
    loading,
    style,
    disabled,
    ...props
}) => {
    const getGradientColors = () => {
        if (disabled) return [theme.colors.surface, theme.colors.surface];
        if (variant === 'primary') return theme.colors.gradientPrimary;
        if (variant === 'glass') return theme.colors.gradientGlass;
        return [theme.colors.surface, theme.colors.surface];
    };

    const Content = (
        <>
            {loading ? (
                <ActivityIndicator color={theme.colors.text} />
            ) : (
                <Text variant="label" className="font-bold text-text mb-0.5">{title}</Text>
            )}
        </>
    );

    if (variant === 'primary' || variant === 'glass') {
        return (
            <TouchableOpacity
                disabled={disabled || loading}
                activeOpacity={0.8}
                {...props}
                className="overflow-hidden rounded-xl"
                style={style}
            >
                <LinearGradient
                    colors={getGradientColors()}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    className="py-3 px-6 rounded-xl flex-row items-center justify-center"
                >
                    {Content}
                </LinearGradient>
            </TouchableOpacity>
        );
    }

    return (
        <TouchableOpacity
            className="py-3 px-6 rounded-xl flex-row items-center justify-center bg-surface"
            style={style}
            disabled={disabled || loading}
            activeOpacity={0.8}
            {...props}
        >
            {Content}
        </TouchableOpacity>
    );
};
