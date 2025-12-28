import React, { useState } from 'react';
import { View, Image, StyleSheet, Dimensions } from 'react-native';
import { GestureDetector, Gesture } from 'react-native-gesture-handler';
import Animated, { runOnJS, useSharedValue } from 'react-native-reanimated';
import images from '../assets/images/360product';

interface Product360ViewProps {
    width: number;
    height: number;
}

const Product360View: React.FC<Product360ViewProps> = ({ width, height }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const startX = useSharedValue(0);

    const updateIndex = (increment: number) => {
        setCurrentIndex((prev) => {
            let nextIndex = (prev + increment) % images.length;
            if (nextIndex < 0) nextIndex += images.length;
            return nextIndex;
        });
    };

    const pan = Gesture.Pan()
        .onStart(() => {
            startX.value = 0;
        })
        .onUpdate((e) => {
            // Sensitivity control: Change image every 10 pixels of drag
            const sensitivity = 5;
            const delta = Math.floor((e.translationX - startX.value) / sensitivity);

            if (Math.abs(delta) >= 1) {
                // Dragging Left (negative translation) -> Next Image (increase index)
                // Dragging Right (positive translation) -> Previous Image (decrease index)
                // Wait, typically dragging left rotates object left, meaning we see right side?
                // It depends on how images were shot. 
                // Usually: Drag Right -> Rotate Right -> increasing index (or decreasing).
                // Let's assume Drag Right (Positive) -> Previous Index (spin counter-clockwise)
                // Let's try direct mapping first: -delta (Left Drag) -> +Index.

                runOnJS(updateIndex)(-delta);
                startX.value = e.translationX;
            }
        });

    return (
        <GestureDetector gesture={pan}>
            <View style={{ width, height, alignItems: 'center', justifyContent: 'center' }}>
                <Image
                    source={images[currentIndex]}
                    style={{ width: '100%', height: '100%' }}
                    resizeMode="contain"
                />
            </View>
        </GestureDetector>
    );
};

export default Product360View;
