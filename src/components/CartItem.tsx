import React from 'react';
import { View, TouchableOpacity, Image as RNImage, StyleSheet } from 'react-native';
import { Text } from './Text';
import { Image as CustomImage } from './Image';
import LinearGradient from 'react-native-linear-gradient';
import { theme } from '../theme';

interface CartItemProps {
    id: string;
    name: string;
    price: number;
    image: any;
    quantity: number;
    onIncrement?: () => void;
    onDecrement?: () => void;
}

export const CartItem: React.FC<CartItemProps> = ({
    id,
    name,
    price,
    image,
    quantity,
    onIncrement,
    onDecrement
}) => {
    return (
        <View style={styles.container}>
            {/* Image Container */}
            <View style={styles.imageContainer}>
                <RNImage
                    source={image}
                    style={styles.productImage}
                    resizeMode="contain"
                />
            </View>

            {/* Content Container */}
            <View style={styles.contentContainer}>
                {/* Product Name */}
                <Text style={styles.title} numberOfLines={2}>
                    {name}
                </Text>

                {/* Price and Controls Details */}
                <View style={styles.bottomRow}>
                    <Text style={styles.price}>
                        $ {price.toLocaleString()}
                    </Text>

                    <View style={styles.controls}>
                        {/* Plus Button */}
                        <TouchableOpacity
                            onPress={onIncrement}
                            activeOpacity={0.8}
                            style={styles.touchableControl}
                        >
                            <LinearGradient
                                colors={theme.colors.gradientAction}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 1 }}
                                style={styles.gradientButton}
                            >
                                <CustomImage name="plus" type="svg" size={14} color="#FFFFFF" />
                            </LinearGradient>
                        </TouchableOpacity>

                        {/* Quantity */}
                        <Text style={styles.quantity}>{quantity}</Text>

                        {/* Minus Button */}
                        <TouchableOpacity
                            onPress={onDecrement}
                            activeOpacity={0.8}
                            style={styles.touchableControl}
                        >
                            <View style={styles.darkButton}>
                                <CustomImage name="minus" type="svg" size={14} color="#FFFFFF" />
                            </View>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 20,
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.divider,
    },
    imageContainer: {
        width: 100,
        height: 100,
        backgroundColor: theme.colors.surface,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },
    productImage: {
        width: 90,
        height: 90,
    },
    contentContainer: {
        flex: 1,
        marginLeft: 16,
        height: 100,
        justifyContent: 'space-between',
        paddingVertical: 4,
    },
    title: {
        fontSize: 16,
        fontFamily: 'Poppins-Bold',
        color: theme.colors.text,
        textTransform: 'uppercase',
        lineHeight: 24,
    },
    bottomRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    price: {
        fontSize: 16,
        fontFamily: 'Poppins-Medium',
        color: theme.colors.textPrice
    },
    controls: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    touchableControl: {
        width: 32,
        height: 32,
    },
    gradientButton: {
        width: '100%',
        height: '100%',
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
    },
    darkButton: {
        width: '100%',
        height: '100%',
        backgroundColor: theme.colors.surface,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
    },
    quantity: {
        fontSize: 16,
        fontFamily: 'Poppins-SemiBold',
        color: theme.colors.text,
        marginHorizontal: 12,
        minWidth: 10,
        textAlign: 'center',
    },
});
