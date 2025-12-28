import React from 'react';
import Svg, { G, Path, Defs, LinearGradient, Stop, Filter, FeFlood, FeColorMatrix, FeOffset, FeGaussianBlur, FeComposite, FeBlend } from 'react-native-svg';

export const ActiveTabShape = ({ width = 107, height = 111 }: { width?: number | string, height?: number | string }) => (
    <Svg width={width} height={height} viewBox="0 0 107 111" fill="none">
        <G filter="url(#filter0_d_1_176)">
            {/* Main Shape with Blue Gradient */}
            <Path
                d="M17 28.0034C17 23.2366 20.3646 19.1324 25.0388 18.1976L65.0388 10.1976C71.2268 8.96001 77 13.6929 77 20.0034V47.6073C77 52.3741 73.6354 56.4783 68.9612 57.4131L28.9612 65.4131C22.7732 66.6507 17 61.9178 17 55.6073V28.0034Z"
                fill="url(#paint0_linear_1_176)"
            />
            {/* Border Stroke/Highlight */}
            <Path
                d="M65.1367 10.6882C71.0152 9.51247 76.5 14.0087 76.5 20.0036V47.6071C76.5 52.1355 73.3037 56.0344 68.8633 56.9225L28.8633 64.9225C22.9848 66.0983 17.5 61.6021 17.5 55.6071V28.0036C17.5 23.4752 20.6963 19.5764 25.1367 18.6882L65.1367 10.6882Z"
                stroke="url(#paint1_linear_1_176)"
                strokeOpacity={0.6}
            />
        </G>
        <Defs>
            <Filter id="filter0_d_1_176" x="-13" y="0" width="120" height="115.611" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                <FeFlood floodOpacity="0" result="BackgroundImageFix" />
                <FeColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                <FeOffset dy="20" />
                <FeGaussianBlur stdDeviation="15" />
                <FeComposite in2="hardAlpha" operator="out" />
                <FeColorMatrix type="matrix" values="0 0 0 0 0.0640972 0 0 0 0 0.0794837 0 0 0 0 0.108333 0 0 0 0.6 0" />
                <FeBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_1_176" />
                <FeBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_1_176" result="shape" />
            </Filter>
            {/* Gradient for the main shape */}
            <LinearGradient id="paint0_linear_1_176" x1="20" y1="7.80536" x2="61.7906" y2="88.8483" gradientUnits="userSpaceOnUse">
                <Stop stopColor="#34C8E8" />
                <Stop offset="1" stopColor="#4E4AF2" />
            </LinearGradient>
            {/* Gradient for the border */}
            <LinearGradient id="paint1_linear_1_176" x1="17" y1="7.80536" x2="51.0751" y2="80.0356" gradientUnits="userSpaceOnUse">
                <Stop stopColor="white" />
                <Stop offset="1" stopColor="white" stopOpacity="0" />
            </LinearGradient>
        </Defs>
    </Svg>
);
