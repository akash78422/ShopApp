import React from 'react';
import { View, Dimensions, StyleSheet } from 'react-native';
import { Text } from './Text';
import { Image } from './Image';
import Svg, { Defs, LinearGradient, Stop, Rect, Path } from 'react-native-svg';

const { width } = Dimensions.get('window');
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

                        <LinearGradient id="bg_gradient" x1="0" y1="0" x2="1" y2="1">
                            <Stop offset="0" stopColor="#2A3346" stopOpacity="0.8" />
                            <Stop offset="0.5" stopColor="#1C212E" stopOpacity="0.9" />
                            <Stop offset="1" stopColor="#11151D" stopOpacity="0.95" />
                        </LinearGradient>


                        <LinearGradient id="border_gradient" x1="0" y1="0" x2="1" y2="1">
                            <Stop offset="0" stopColor="white" stopOpacity="0.3" />
                            <Stop offset="0.4" stopColor="white" stopOpacity="0.1" />
                            <Stop offset="1" stopColor="white" stopOpacity="0.05" />
                        </LinearGradient>


                        <LinearGradient id="sheen_gradient" x1="0" y1="0" x2="0" y2="1">
                            <Stop offset="0" stopColor="white" stopOpacity="0.05" />
                            <Stop offset="1" stopColor="white" stopOpacity="0" />
                        </LinearGradient>
                    </Defs>


                    <Path
                        d="M60 100C60 88.9543 68.9543 80 80 80H390C401.046 80 410 88.9543 410 100V262.156C410 272.323 402.372 280.872 392.271 282.026L82.2709 317.455C70.4029 318.811 60 309.529 60 297.584V100Z"
                        fill="url(#bg_gradient)"
                        stroke="url(#border_gradient)"
                        strokeWidth="1.5"
                    />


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


        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
        alignItems: 'center',
        marginTop: 24,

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
