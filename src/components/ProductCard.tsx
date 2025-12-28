import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Text } from './Text';
import { Image } from './Image';
import { ProductCardBackground } from './ProductCardBackground';
import { theme } from '../theme';
import { Product } from '../types';

interface ProductCardProps {
    product: Product;
    onPress: () => void;
    onAddToCart?: () => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onPress }) => {
    return (
        <TouchableOpacity
            onPress={onPress}
            activeOpacity={0.9}
            style={{ width: '100%', aspectRatio: 0.75, marginBottom: 5 }}
        >
            <ProductCardBackground style={{ flex: 1 }}>
                <View className="flex-1 px-4 py-4">
                    <TouchableOpacity className="absolute top-2 right-2 z-10">
                        <Image name="heart" type="svg" size={22} color="#FFFFFF" />
                    </TouchableOpacity>

                    {/* Image Section - 50% of card height */}
                    <View style={{ height: '50%' }} className="w-full items-center justify-center px-2 pt-6">
                        <Image
                            name={product.image as any}
                            className="w-full h-full"
                            resizeMode="contain"
                        />
                    </View>

                    {/* Text Section - 50% of card height */}
                    <View style={{ height: '50%' }} className="justify-center px-3 pb-4">
                        <Text className="text-white/60 text-[11px] font-poppins-medium mb-1">
                            {product.category} Bike
                        </Text>
                        <Text className="text-white text-[17px] font-poppins-bold uppercase mb-1.5 leading-tight" numberOfLines={2}>
                            {product.name}
                        </Text>
                        <Text className="text-white/90 text-[15px] font-poppins-semibold">
                            $ {product.price.toLocaleString()}
                        </Text>
                    </View>
                </View>
            </ProductCardBackground>
        </TouchableOpacity>
    );
};
