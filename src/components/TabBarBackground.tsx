import React from 'react';
import { Dimensions } from 'react-native';
import Svg, { Path, Defs, LinearGradient, Stop } from 'react-native-svg';

const { width } = Dimensions.get('window');
const HEIGHT = 90;
const SLANT_OFFSET = 20; // The difference in height between left and right

export const TabBarBackground = () => {
    // Path definition:
    // Start bottom-left (0, HEIGHT)
    // Line to bottom-right (width, HEIGHT)
    // Line to top-right (width, 0)
    // Line to top-left (0, SLANT_OFFSET) - this creates the slant where left is lower height (higher Y value)
    const path = `
        M 0 ${HEIGHT}
        L ${width} ${HEIGHT}
        L ${width} 0
        L 0 ${SLANT_OFFSET}
        Z
    `;

    return (
        <Svg width={width} height={HEIGHT} style={{ position: 'absolute', bottom: 0 }}>
            <Defs>
                <LinearGradient id="tab_grad" x1="0" y1="0" x2="1" y2="1">
                    <Stop offset="0" stopColor="#1e2638" stopOpacity="1" />
                    <Stop offset="1" stopColor="#141a24" stopOpacity="1" />
                </LinearGradient>
            </Defs>
            <Path d={path} fill="url(#tab_grad)" />
            {/* Optional: border-top line if needed using stroke */}
        </Svg>
    );
};
