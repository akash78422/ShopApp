import React from 'react';
import { View, Dimensions, StyleSheet } from 'react-native';
import { Text } from './Text';
import { Image } from './Image';
import Svg, { Defs, LinearGradient, Stop, Rect, Path } from 'react-native-svg';

const { width } = Dimensions.get('window');
// Standard margin is usually 24 on each side, so width - 48.
const CARD_WIDTH = width - 48;
const CARD_HEIGHT = 260;
const RADIUS = 20;

export const PromoCard = () => {
    return (
        <View style={styles.container}>
            <View style={{ width: CARD_WIDTH, height: CARD_HEIGHT }}>
                <Svg
                    width="100%"
                    height="100%"
                    viewBox="50 70 370 260"
                    preserveAspectRatio="xMidYMid meet"
                >
                    <Defs>
                        {/* 
                           Background Gradient: Deep dark blue/grey simulating the glass base.
                        */}
                        <LinearGradient id="bg_gradient" x1="0" y1="0" x2="1" y2="1">
                            <Stop offset="0" stopColor="#2A3346" stopOpacity="0.8" />
                            <Stop offset="0.5" stopColor="#1C212E" stopOpacity="0.9" />
                            <Stop offset="1" stopColor="#11151D" stopOpacity="0.95" />
                        </LinearGradient>

                        {/* 
                           Border Gradient: 
                           Simulates a light source from top-left.
                        */}
                        <LinearGradient id="border_gradient" x1="0" y1="0" x2="1" y2="1">
                            <Stop offset="0" stopColor="white" stopOpacity="0.3" />
                            <Stop offset="0.4" stopColor="white" stopOpacity="0.1" />
                            <Stop offset="1" stopColor="white" stopOpacity="0.05" />
                        </LinearGradient>

                        {/* 
                           Subtle Gloss Gradient for top sheen
                        */}
                        <LinearGradient id="sheen_gradient" x1="0" y1="0" x2="0" y2="1">
                            <Stop offset="0" stopColor="white" stopOpacity="0.05" />
                            <Stop offset="1" stopColor="white" stopOpacity="0" />
                        </LinearGradient>
                    </Defs>

                    {/* 
                        The Main Card Shape 
                        Original path data restored to match the specific "slanted" shape.
                    */}
                    <Path
                        d="M60 100C60 88.9543 68.9543 80 80 80H390C401.046 80 410 88.9543 410 100V262.156C410 272.323 402.372 280.872 392.271 282.026L82.2709 317.455C70.4029 318.811 60 309.529 60 297.584V100Z"
                        fill="url(#bg_gradient)"
                        stroke="url(#border_gradient)"
                        strokeWidth="1.5"
                    />

                    {/* 
                       Optional: Top Sheen overlay using the same path but clipped or masked 
                       For simplicity and performance, we can just duplicate the path with the sheen gradient
                       and likely a mask, but since the shape is complex, a simple overlay might conflict.
                       We will rely on the border and main gradient for the effect for now.
                    */}
                </Svg>

                {/* Content Overlay */}
                <View className="absolute inset-0 justify-center items-center">
                    <View className="absolute inset-0 pb-12 items-center justify-center">
                        <Image
                            name="promotionCycle"
                            resizeMode="contain"
                            className="w-[90%] h-[90%]"
                        />
                    </View>
                    <View className="absolute bottom-10 left-10">
                        <Text
                            className="font-poppins-bold text-[26px] leading-[32px] text-white/60"
                        >
                            30% Off
                        </Text>
                    </View>
                </View>
            </View>

            {/* 
                Blue Glow Element (Positioned absolutely behind or to the side)
                This mimics the blue shape in the bottom-right of the reference image.
                We can add an absolute positioned View with a shadow or gradient behind the card if needed.
                For now, the user asked for the *container*, effectively the card itself. 
                If the blue part is the background of the screen, we leave it out of the card.
                If it's part of the card design (like a glow), we can add it here.
                Assuming the image shows the card ON TOP of a blue background element, 
                I will stick to the card itself (the dark rectangle).
            */}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
        alignItems: 'center',
        marginTop: 24,
        // Add a subtle shadow to lift the card
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 10,
        },
        shadowOpacity: 0.3,
        shadowRadius: 20,
        elevation: 10,
    },
});
