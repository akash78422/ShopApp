import React from 'react';
import { View, ViewStyle, StyleSheet } from 'react-native';
import Svg, { Path, Defs, LinearGradient, Stop, Filter, FeFlood, FeColorMatrix, FeOffset, FeGaussianBlur, FeComposite, FeBlend } from 'react-native-svg';

interface ProductCardBackgroundProps {
    children?: React.ReactNode;
    style?: ViewStyle;
}

export const ProductCardBackground: React.FC<ProductCardBackgroundProps> = ({ children, style }) => {
    return (
        <View style={style}>
            <Svg width="100%" height="100%" viewBox="-40 10 280 380" fill="none" style={StyleSheet.absoluteFill}>
                <Defs>
                    <Filter id="filter0_dd_1_74" x="-40" y="0" width="285" height="374.864" filterUnits="userSpaceOnUse">
                        <FeFlood floodOpacity="0" result="BackgroundImageFix" />
                        <FeColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                        <FeOffset dy="20" />
                        <FeGaussianBlur stdDeviation="30" />
                        <FeComposite in2="hardAlpha" operator="out" />
                        <FeColorMatrix type="matrix" values="0 0 0 0 0.0640972 0 0 0 0 0.0794837 0 0 0 0 0.108333 0 0 0 1 0" />
                        <FeBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_1_74" />
                        <FeColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                        <FeOffset dy="-20" />
                        <FeGaussianBlur stdDeviation="20" />
                        <FeComposite in2="hardAlpha" operator="out" />
                        <FeColorMatrix type="matrix" values="0 0 0 0 0.167014 0 0 0 0 0.203125 0 0 0 0 0.270833 0 0 0 0.5 0" />
                        <FeBlend mode="normal" in2="effect1_dropShadow_1_74" result="effect2_dropShadow_1_74" />
                        <FeBlend mode="normal" in="SourceGraphic" in2="effect2_dropShadow_1_74" result="shape" />
                    </Filter>
                    <LinearGradient id="paint0_linear_1_74" x1="79.5" y1="121.167" x2="115.716" y2="262.152" gradientUnits="userSpaceOnUse">
                        <Stop stopColor="#353F54" />
                        <Stop offset="1" stopColor="#222834" />
                    </LinearGradient>
                    <LinearGradient id="paint1_linear_1_74" x1="38.5" y1="66.3948" x2="168.663" y2="154.032" gradientUnits="userSpaceOnUse">
                        <Stop stopColor="white" />
                        <Stop offset="0.844522" />
                        <Stop offset="1" />
                    </LinearGradient>
                </Defs>
                <Path
                    d="M20 95.1543C20 85.0394 27.552 76.5168 37.5934 75.2996L162.593 60.1481C174.506 58.7041 185 68.0028 185 80.0028V259.71C185 269.825 177.448 278.348 167.407 279.565L42.4067 294.716C30.4938 296.16 20 286.862 20 274.862V95.1543Z"
                    fill="url(#paint0_linear_1_74)"
                // filter="url(#filter0_dd_1_74)" // SVG Filters might not work on native reliably, keeping code but might need native shadow fallback
                />
                <Path
                    d="M162.714 61.1411C174.031 59.7695 184 68.6026 184 80.0025V259.71C184 269.319 176.825 277.416 167.286 278.572L42.2861 293.723C30.9691 295.095 21.0002 286.262 21 274.862V95.1538C21.0002 85.5449 28.1747 77.4488 37.7139 76.2925L162.714 61.1411Z"
                    stroke="url(#paint1_linear_1_74)"
                    strokeOpacity="0.2"
                    strokeWidth="2"
                />
            </Svg>
            {children}
        </View>
    );
};
