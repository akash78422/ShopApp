import React from 'react';
// Force update
import { View, StyleSheet, Dimensions, ViewProps } from 'react-native';
import Svg, { Path, Defs, LinearGradient, Stop, Rect, G } from 'react-native-svg';
import { theme } from '../theme';

const { width, height } = Dimensions.get('window');

interface BackgroundLayoutProps extends ViewProps {
    children: React.ReactNode;
}

export const BackgroundLayout: React.FC<BackgroundLayoutProps> = ({ children, style, ...props }) => {
    return (
        <View className="flex-1 bg-backgroundDark" style={style} {...props}>
            <View style={[StyleSheet.absoluteFill, { zIndex: 0 }]} pointerEvents="none">
                <Svg
                    height="100%"
                    width="100%"
                    style={StyleSheet.absoluteFill}
                    viewBox="0 0 390 695"
                    preserveAspectRatio="none"
                >
                    <Defs>
                        <LinearGradient
                            id="paint0_linear_2_23"
                            x1="168.5"
                            y1="0.5"
                            x2="372.499"
                            y2="720.5"
                            gradientUnits="userSpaceOnUse"
                        >
                            <Stop offset="0" stopColor="#37B6E9" />
                            <Stop offset="1" stopColor="#4B4CED" />
                        </LinearGradient>
                    </Defs>

                    {/* Layer 1: Solid Dark Background */}
                    {/* Ensure full coverage */}
                    <Rect
                        x="-100"
                        y="-100"
                        width="1000"
                        height="2000"
                        fill={theme.colors.backgroundDark}
                    />

                    {/* Layer 2: Exact User Shape */}
                    {/* Moved down further as per user request */}
                    <G y="150">
                        <Path
                            d="M242.5 167.5L322 0L393.5 59.5V720.5L-20 705L242.5 167.5Z"
                            fill="url(#paint0_linear_2_23)"
                        />
                    </G>
                </Svg>
            </View>

            <View className="flex-1" style={{ zIndex: 1 }}>
                {children}
            </View>
        </View>
    );
};
