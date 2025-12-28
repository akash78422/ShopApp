import React from 'react';
import { Text as RNText, TextProps as RNTextProps, Platform, TextStyle, StyleProp } from 'react-native';

export type TextVariant = 'h1' | 'h2' | 'h3' | 'h4' | 'body' | 'label' | 'caption' | 'small';

interface TextComponentProps extends RNTextProps {
    variant?: TextVariant;
    className?: string;
    style?: StyleProp<TextStyle>;
}

export const Text: React.FC<TextComponentProps> = ({
    variant = 'body',
    className = '',
    children,
    style,
    adjustsFontSizeToFit = false, // Changed default to false to be safer, or true if requested. Snippet had true.
    minimumFontScale = 0.5,
    ...props
}) => {

    const variantStyles: Record<TextVariant, string> = {
        h1: "font-poppins-bold text-4xl",
        h2: "font-poppins-bold text-3xl",
        h3: "font-poppins-bold text-2xl",
        h4: "font-poppins-bold text-xl",
        body: "font-poppins text-base",
        label: "font-poppins-medium text-base",
        caption: "font-poppins text-sm text-textLight",
        small: "font-poppins text-xs",
    };

    const selectedVariant = variantStyles[variant] || variantStyles.body;

    // Android specific text fixes
    const androidStyle: StyleProp<TextStyle> = Platform.OS === 'android' ? {
        includeFontPadding: false,
        textAlignVertical: 'center',
    } : {};

    return (
        <RNText
            className={`text-text ${selectedVariant} ${className}`}
            style={[androidStyle, style]}
            adjustsFontSizeToFit={adjustsFontSizeToFit}
            minimumFontScale={minimumFontScale}
            {...props}
        >
            {children}
        </RNText>
    );
};
