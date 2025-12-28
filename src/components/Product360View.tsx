import React, { useState } from 'react';
import { View, Image } from 'react-native';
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
            const sensitivity = 5;
            const delta = Math.floor((e.translationX - startX.value) / sensitivity);

            if (Math.abs(delta) >= 1) {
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
