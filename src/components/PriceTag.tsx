import React from 'react';
import { StyleSheet, TextProps } from 'react-native';
import { Text } from './Text';
import { theme } from '../theme';

interface PriceTagProps extends TextProps {
    price: number;
    currency?: string;
    size?: 's' | 'm' | 'l';
}

export const PriceTag: React.FC<PriceTagProps> = ({
    price,
    currency = '$',
    size = 'm',
    style,
    ...props
}) => {
    const getFontSize = () => {
        switch (size) {
            case 's': return 'text-sm';
            case 'l': return 'text-3xl';
            default: return 'text-xl';
        }
    };

    return (
        <Text
            variant="h3"
            className={`text-secondary ${getFontSize()}`}
            style={[
                {
                    textShadowColor: 'rgba(55, 182, 233, 0.3)',
                    textShadowOffset: { width: 0, height: 0 },
                    textShadowRadius: 10,
                },
                style
            ]}
            {...props}
        >
            {currency}{price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
        </Text>
    );
};
