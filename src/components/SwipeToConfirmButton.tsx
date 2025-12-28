import React, { useState } from 'react';
import { View, StyleSheet, Vibration, Platform, LayoutChangeEvent } from 'react-native';
import { Text } from './Text';
import { GestureDetector, Gesture } from 'react-native-gesture-handler';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withSpring,
    runOnJS,
    interpolate,
    Extrapolate,
} from 'react-native-reanimated';
import LinearGradient from 'react-native-linear-gradient';
import Svg, { Path } from 'react-native-svg';

interface SwipeToConfirmButtonProps {
    onConfirm: () => void;
    text?: string;
    disabled?: boolean;
}

const BUTTON_HEIGHT = 44;
const THUMB_SIZE = 36;
const THUMB_PADDING = 4;
const SWIPE_THRESHOLD = 0.85;

export const SwipeToConfirmButton: React.FC<SwipeToConfirmButtonProps> = ({
    onConfirm,
    text = 'Checkout',
    disabled = false,
}) => {
    const [containerWidth, setContainerWidth] = useState(0);
    const [isCompleted, setIsCompleted] = useState(false);
    const translateX = useSharedValue(0);

    const maxSwipeDistance = containerWidth - THUMB_SIZE - THUMB_PADDING * 2;
    const threshold = maxSwipeDistance * SWIPE_THRESHOLD;

    const handleSuccess = () => {
        if (isCompleted || disabled) return;

        setIsCompleted(true);

        // Haptic feedback
        if (Platform.OS === 'ios') {
            Vibration.vibrate(10);
        } else {
            Vibration.vibrate(50);
        }

        // Trigger callback
        onConfirm();

        // Reset after a delay
        setTimeout(() => {
            translateX.value = withSpring(0, {
                damping: 20,
                stiffness: 150,
            });
            setIsCompleted(false);
        }, 300);
    };

    const gesture = Gesture.Pan()
        .enabled(!disabled && !isCompleted)
        .onUpdate((event) => {
            // Direct translationX mapping - finger follows exactly
            const newValue = Math.max(0, Math.min(event.translationX, maxSwipeDistance));
            translateX.value = newValue;
        })
        .onEnd(() => {
            if (translateX.value >= threshold) {
                // Complete the swipe
                translateX.value = withSpring(maxSwipeDistance, {
                    damping: 15,
                    stiffness: 150,
                });
                runOnJS(handleSuccess)();
            } else {
                // Spring back to start
                translateX.value = withSpring(0, {
                    damping: 20,
                    stiffness: 150,
                });
            }
        });

    const thumbAnimatedStyle = useAnimatedStyle(() => ({
        transform: [{ translateX: translateX.value }],
    }));

    const progressAnimatedStyle = useAnimatedStyle(() => {
        const progress = interpolate(
            translateX.value,
            [0, maxSwipeDistance],
            [0, 1],
            Extrapolate.CLAMP
        );

        return {
            opacity: interpolate(progress, [0, 0.5, 1], [0, 0.3, 0.6], Extrapolate.CLAMP),
            transform: [
                {
                    scaleX: progress,
                },
            ],
        };
    });

    const textAnimatedStyle = useAnimatedStyle(() => {
        const progress = interpolate(
            translateX.value,
            [0, maxSwipeDistance * 0.3],
            [1, 0],
            Extrapolate.CLAMP
        );

        return {
            opacity: progress,
        };
    });

    const onLayout = (event: LayoutChangeEvent) => {
        const { width } = event.nativeEvent.layout;
        setContainerWidth(width);
    };

    return (
        <View
            style={[styles.container, disabled && styles.containerDisabled]}
            onLayout={onLayout}
        >
            {/* Background blur effect */}
            <View style={styles.backgroundBlur}>
                <LinearGradient
                    colors={['rgba(40, 48, 64, 0.8)', 'rgba(30, 35, 48, 0.9)']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.gradientBackground}
                />
            </View>

            {/* Progress fill */}
            <Animated.View style={[styles.progressFill, progressAnimatedStyle]}>
                <LinearGradient
                    colors={['rgba(52, 200, 232, 0.3)', 'rgba(78, 74, 242, 0.3)']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.progressGradient}
                />
            </Animated.View>

            {/* Center text */}
            <Animated.View style={[styles.textContainer, textAnimatedStyle]} pointerEvents="none">
                <Text style={styles.text}>{text}</Text>
            </Animated.View>

            {/* Draggable thumb */}
            <GestureDetector gesture={gesture}>
                <Animated.View style={[styles.thumbContainer, thumbAnimatedStyle]}>
                    <LinearGradient
                        colors={['#34C8E8', '#4E4AF2']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.thumb}
                    >
                        <Svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                            <Path
                                d="M9 18L15 12L9 6"
                                stroke="#FFFFFF"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </Svg>
                    </LinearGradient>
                </Animated.View>
            </GestureDetector>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        height: BUTTON_HEIGHT,
        borderRadius: 10,
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: 'rgba(30, 35, 48, 0.5)',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
    },
    containerDisabled: {
        opacity: 0.5,
    },
    backgroundBlur: {
        ...StyleSheet.absoluteFillObject,
        borderRadius: 10,
        overflow: 'hidden',
    },
    gradientBackground: {
        flex: 1,
    },
    progressFill: {
        position: 'absolute',
        left: 0,
        top: 0,
        bottom: 0,
        width: '100%',
        transformOrigin: 'left',
        borderRadius: 10,
        overflow: 'hidden',
    },
    progressGradient: {
        flex: 1,
    },
    textContainer: {
        ...StyleSheet.absoluteFillObject,
        alignItems: 'center',
        justifyContent: 'center',
        paddingLeft: THUMB_SIZE,
    },
    text: {
        fontSize: 14,
        fontWeight: '600',
        color: 'rgba(255, 255, 255, 0.7)',
        fontFamily: 'Poppins-SemiBold',
        letterSpacing: 0.5,
    },
    thumbContainer: {
        position: 'absolute',
        left: THUMB_PADDING,
        top: THUMB_PADDING,
        width: THUMB_SIZE,
        height: THUMB_SIZE,
    },
    thumb: {
        width: '100%',
        height: '100%',
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#4E4AF2',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.4,
        shadowRadius: 6,
        elevation: 6,
    },
});
