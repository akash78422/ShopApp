import React from 'react';
import { View, StyleSheet, Dimensions, ViewProps } from 'react-native';
import Svg, { Path, Defs, LinearGradient, Stop, Rect } from 'react-native-svg';
import { theme } from '../theme';

const { width, height } = Dimensions.get('window');

interface ProductDetailsBackgroundProps extends ViewProps {
    children: React.ReactNode;
}

export const ProductDetailsBackground: React.FC<ProductDetailsBackgroundProps> = ({ children, style, ...props }) => {
    return (
        <View style={[styles.container, style]} {...props}>
            <View style={StyleSheet.absoluteFill}>
                <Svg width={width} height={height} viewBox="0 0 382 641" preserveAspectRatio="none">
                    <Defs>
                        <LinearGradient id="paint0_linear_1_183" x1="188.5" y1="-79.5" x2="392.499" y2="640.5" gradientUnits="userSpaceOnUse">
                            <Stop offset="0" stopColor="#37B6E9" />
                            <Stop offset="1" stopColor="#4B4CED" />
                        </LinearGradient>
                    </Defs>

                    {/* Base Background */}
                    <Rect x="0" y="0" width={width} height={height} fill={theme.colors.backgroundDark} />

                    <Path
                        d="M262.5 87.5L342 -80L413.5 -20.5V640.5L0 625L262.5 87.5Z"
                        fill="url(#paint0_linear_1_183)"
                    />
                </Svg>
            </View>
            <View style={{ flex: 1 }}>
                {children}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    }
});
