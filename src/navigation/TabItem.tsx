import React, { useEffect } from 'react';
import { View, TouchableOpacity } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSpring, withTiming, interpolate, Extrapolation } from 'react-native-reanimated';
import { Image } from '../components/Image';
import { ActiveTabShape } from '../components/ActiveTabShape';

type TabItemProps = {
    isFocused: boolean;
    onPress: () => void;
    iconName: string;
};

export const TabItem = ({ isFocused, onPress, iconName }: TabItemProps) => {
    // Shared value for animation focus state (0 = inactive, 1 = active)
    const progress = useSharedValue(isFocused ? 1 : 0);

    useEffect(() => {
        progress.value = withTiming(isFocused ? 1 : 0, {
            duration: 300,
        });
    }, [isFocused]);

    // Active Tab Animation Style
    const activeTabStyle = useAnimatedStyle(() => {
        const translateY = interpolate(progress.value, [0, 1], [20, -2], Extrapolation.CLAMP);
        const opacity = interpolate(progress.value, [0, 1], [0, 1], Extrapolation.CLAMP);
        const scale = interpolate(progress.value, [0, 1], [0.5, 1], Extrapolation.CLAMP);

        return {
            transform: [{ translateY }, { translateX: 3 }, { scale }],
            opacity,
        };
    });

    // Inactive Tab Animation Style
    const inactiveTabStyle = useAnimatedStyle(() => {
        const opacity = interpolate(progress.value, [0, 1], [1, 0], Extrapolation.CLAMP);
        const scale = interpolate(progress.value, [0, 1], [1, 0.8], Extrapolation.CLAMP);

        return {
            opacity,
            transform: [{ scale }],
        };
    });

    // Visual balancing for sizes
    const isCycle = iconName === 'cycle';
    const activeSize = isCycle ? 28 : 22;
    const inactiveSize = isCycle ? 28 : 22;

    return (
        <TouchableOpacity
            onPress={onPress}
            className="items-center justify-center flex-1 h-full"
            activeOpacity={1}
            style={{ overflow: 'visible' }}
        >
            {/* Active State (Absolute overlay) */}
            <Animated.View
                className="absolute items-center justify-center w-[60px] h-[60px]"
                style={[activeTabStyle, { zIndex: 10 }]} // Higher zIndex when active
                pointerEvents="none" // Pass touches to parent TouchableOpacity
            >
                {/* Background Shape */}
                <View className="absolute inset-0 items-center justify-center" style={{ overflow: 'visible' }}>
                    <ActiveTabShape width={100} height={100} />
                </View>
                {/* Icon */}
                <View className="absolute" style={{ transform: [{ translateY: -17 }, { translateX: -5 }] }}>
                    <Image
                        name={iconName as any}
                        type="svg"
                        size={activeSize}
                        color="#FFFFFF"
                    />
                </View>
            </Animated.View>

            {/* Inactive State */}
            <Animated.View style={inactiveTabStyle}>
                <View className="items-center justify-center opacity-40">
                    <Image
                        name={iconName as any}
                        type="svg"
                        size={inactiveSize}
                        color="#FFFFFF"
                    />
                </View>
            </Animated.View>
        </TouchableOpacity>
    );
};
