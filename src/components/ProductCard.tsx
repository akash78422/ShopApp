import React from 'react';
import { View, Text, Image, Pressable, StyleSheet, TouchableOpacity } from 'react-native';
import Svg, { Path, Defs, LinearGradient, Stop } from 'react-native-svg';
import { Product } from '../types';

interface ProductCardProps {
    product: Product;
    onPress: () => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onPress }) => {
    return (
        <TouchableOpacity onPress={onPress} activeOpacity={0.9}>
            <View style={styles.container}>
                {/* SVG Background Shape */}
                <Svg width="100%" height="100%" viewBox="55 55 175 245" fill="none" style={StyleSheet.absoluteFill} preserveAspectRatio="none">
                    <Defs>
                        <LinearGradient id="cardGradient" x1="119.5" y1="121.167" x2="155.716" y2="262.152" gradientUnits="userSpaceOnUse">
                            <Stop offset="0" stopColor="#353F54" />
                            <Stop offset="1" stopColor="#222834" />
                        </LinearGradient>
                        <LinearGradient id="borderGradient" x1="78.5" y1="66.3948" x2="208.663" y2="154.032" gradientUnits="userSpaceOnUse">
                            <Stop offset="0" stopColor="white" stopOpacity="0.2" />
                            <Stop offset="0.844522" stopColor="white" stopOpacity="0" />
                            <Stop offset="1" stopColor="white" stopOpacity="0" />
                        </LinearGradient>
                    </Defs>

                    {/* Main Card Path */}
                    <Path
                        d="M60 95.1543C60 85.0393 67.552 76.5167 77.5934 75.2996L202.593 60.1481C214.506 58.7041 225 68.0027 225 80.0028V259.71C225 269.825 217.448 278.348 207.407 279.565L82.4067 294.716C70.4938 296.16 60 286.862 60 274.861V95.1543Z"
                        fill="url(#cardGradient)"
                    />

                    {/* Border Stroke */}
                    <Path
                        d="M202.714 61.1411C214.031 59.7694 224 68.6026 224 80.0024V259.71C224 269.319 216.825 277.416 207.286 278.572L82.2861 293.723C70.9691 295.095 61.0002 286.262 61 274.862V95.1538C61.0002 85.5448 68.1747 77.4487 77.7139 76.2925L202.714 61.1411Z"
                        stroke="url(#borderGradient)"
                        strokeOpacity="0.2"
                        strokeWidth="2"
                    />
                </Svg>

                {/* Content Overlay */}
                <View style={styles.content}>
                    {/* Heart Icon */}
                    <Pressable style={styles.heartContainer}>
                        <Svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                            <Path
                                d="M10 17.5C10 17.5 2.5 13 2.5 7.5C2.5 5.5 4 3.5 6.5 3.5C8 3.5 9.5 4.5 10 6C10.5 4.5 12 3.5 13.5 3.5C16 3.5 17.5 5.5 17.5 7.5C17.5 13 10 17.5 10 17.5Z"
                                stroke="#6FA8FF"
                                strokeWidth="1.5"
                                fill="none"
                            />
                        </Svg>
                    </Pressable>

                    {/* Product Image */}
                    <View style={styles.imageContainer}>
                        <Image
                            source={
                                product.image === 'blackCycle' ? require('../assets/images/blackCycle.png') :
                                    product.image === 'whiteCycle' ? require('../assets/images/whiteCycle.png') :
                                        product.image === 'helmet' ? require('../assets/images/helmet.png') :
                                            require('../assets/images/blackCycle.png')
                            }
                            style={styles.productImage}
                            resizeMode="contain"
                        />
                    </View>

                    {/* Text Content */}
                    <View style={styles.textContainer}>
                        <Text style={styles.category}>{product.category} Bike</Text>
                        <Text style={styles.title}>{product.name}</Text>
                        <Text style={styles.price}>$ {product.price.toLocaleString()}</Text>
                    </View>
                </View>

            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        width: 165,
        height: 250,
        position: 'relative',
    },
    svgBackground: {
        position: 'absolute',
        top: 0,
        left: 0,
    },
    content: {
        flex: 1,
        paddingHorizontal: 16,
        paddingTop: 16,
        paddingBottom: 20,
    },
    heartContainer: {
        position: 'absolute',
        top: 16,
        right: 16,
        zIndex: 10,
    },
    imageContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 20,
        marginBottom: 12,
        height: 100,
    },
    productImage: {
        width: 120,
        height: 88,
    },
    textContainer: {
        alignItems: 'flex-start',
        marginTop: 'auto',
    },
    category: {
        fontSize: 12,
        color: '#9CA3AF',
        fontWeight: '400',
        marginBottom: 4,
    },
    title: {
        fontSize: 16,
        color: '#FFFFFF',
        fontWeight: '700',
        letterSpacing: 0.5,
        marginBottom: 6,
    },
    price: {
        fontSize: 14,
        color: '#9CA3AF',
        fontWeight: '400',
    },
});
