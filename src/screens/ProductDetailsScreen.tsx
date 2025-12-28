import React, { useState } from 'react';
import { View, Image, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity, Alert } from 'react-native';
import { Text } from '../components/Text';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import { useDispatch } from 'react-redux';
import { RootStackParamList } from '../navigation/types';
import { theme } from '../theme';
import { Button } from '../components/Button';
import { PriceTag } from '../components/PriceTag';
import { addToCart } from '../store/slices/cartSlice';

type ProductDetailsRouteProp = RouteProp<RootStackParamList, 'ProductDetails'>;

const ProductDetailsScreen = () => {
    const route = useRoute<ProductDetailsRouteProp>();
    const navigation = useNavigation();
    const dispatch = useDispatch();
    const { product } = route.params;
    const [activeTab, setActiveTab] = useState<'description' | 'specs'>('description');

    const handleAddToCart = () => {
        dispatch(addToCart(product));
        Alert.alert('Success', 'Added to cart!', [{ text: 'OK' }]);
    };

    return (
        <SafeAreaView className="flex-1 bg-background">
            <ScrollView contentContainerStyle={{ paddingBottom: 120 }} showsVerticalScrollIndicator={false}>
                {/* Header */}
                <View className="flex-row justify-between items-center px-6 pt-6">
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <LinearGradient
                            colors={[theme.colors.surface, '#2A3342']}
                            className="w-10 h-10 rounded-xl items-center justify-center border border-white/5"
                        >
                            <Text variant="h3">←</Text>
                        </LinearGradient>
                    </TouchableOpacity>
                    <Text variant="h4" className="text-text" numberOfLines={1}>{product.name}</Text>
                    <View className="w-10" />
                </View>

                {/* Hero Image */}
                <View className="h-[250px] w-full items-center justify-center my-6">
                    <Image
                        source={{ uri: product.image }}
                        className="w-[90%] h-[90%]"
                        resizeMode="contain"
                    />
                </View>

                {/* Content Container (Rounded Sheet) */}
                <View className="flex-1 bg-surface/30 rounded-t-[30px] py-8 min-h-[400px]">
                    {/* Tabs */}
                    <View className="flex-row px-6 mb-4">
                        <TouchableOpacity
                            className={`mr-6 pb-2 ${activeTab === 'description' ? '' : ''}`}
                            onPress={() => setActiveTab('description')}
                        >
                            <Text variant="body" className={`${activeTab === 'description' ? 'text-secondary font-bold' : 'text-textLight'}`}>Description</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            className={`mr-6 pb-2 ${activeTab === 'specs' ? '' : ''}`}
                            onPress={() => setActiveTab('specs')}
                        >
                            <Text variant="body" className={`${activeTab === 'specs' ? 'text-secondary font-bold' : 'text-textLight'}`}>Specification</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Tab Content */}
                    <View className="px-6">
                        {activeTab === 'description' ? (
                            <Text variant="body" className="text-textLight leading-6">{product.description}</Text>
                        ) : (
                            <View>
                                {Object.entries(product.specs).map(([key, value]) => (
                                    <View key={key} className="flex-row justify-between py-2 border-b border-border">
                                        <Text variant="body" className="text-textLight">{key}</Text>
                                        <Text variant="label" className="text-text">{value}</Text>
                                    </View>
                                ))}
                            </View>
                        )}
                    </View>
                </View>
            </ScrollView>

            {/* Footer / CTA */}
            <View className="absolute bottom-0 left-0 right-0 bg-[#242C3B] p-6 pb-10 flex-row items-center justify-between shadow-lg elevation-20"
                style={{
                    shadowColor: "#000",
                    shadowOffset: { width: 0, height: -10 },
                    shadowOpacity: 0.2,
                    shadowRadius: 20
                }}
            >
                <View className="flex-[0.4]">
                    <Text variant="small" className="text-textLight">Price</Text>
                    <PriceTag price={product.price} size="l" />
                </View>
                <Button title="Add to Cart" onPress={handleAddToCart} style={{ flex: 0.55 }} />
            </View>
        </SafeAreaView>
    );
};

export default ProductDetailsScreen;
