import React from 'react';
import { View, Image, ScrollView, SafeAreaView, TouchableOpacity, Dimensions, Alert } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import { useDispatch } from 'react-redux';
import { RootStackParamList } from '../navigation/types';
import { theme } from '../theme';
import { ProductDetailsBackground } from '../components/ProductDetailsBackground';

import { ProductDetailsCard } from '../components/ProductDetailsCard';
import Product360View from '../components/Product360View';
import { addToCart } from '../store/slices/cartSlice';

type ProductDetailsRouteProp = RouteProp<RootStackParamList, 'ProductDetails'>;

const { width } = Dimensions.get('window');

const ProductDetailsScreen = () => {
    const route = useRoute<ProductDetailsRouteProp>();
    const navigation = useNavigation();
    const dispatch = useDispatch();
    const { product } = route.params;

    const handleAddToCart = () => {
        dispatch(addToCart(product));
        Alert.alert('Success', 'Added to cart!', [{ text: 'OK' }]);
    };

    return (
        <ProductDetailsBackground>
            <SafeAreaView className="flex-1">
                {/* Header */}
                <View className="flex-row justify-between items-center px-6 pt-6 z-10">
                    <TouchableOpacity
                        onPress={() => navigation.goBack()}
                        style={{ width: 50, height: 50 }}
                    >
                        <LinearGradient
                            colors={['#34C8E8', '#4E4AF2']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            className="w-full h-full rounded-xl items-center justify-center"
                        >
                            <Svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                <Path
                                    d="M19 12H5M5 12L12 19M5 12L12 5"
                                    stroke="#FFFFFF"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </Svg>
                        </LinearGradient>
                    </TouchableOpacity>
                    <View style={{ width: 50 }} />
                </View>

                {/* Main ScrollView with Content */}
                <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ paddingBottom: 40 }}
                >
                    {/* Hero Image Section */}
                    <View className="items-center justify-center mt-4 mb-6" style={{ height: 320 }}>
                        <Product360View width={width * 0.9} height={320} />
                    </View>

                    {/* New Product Details Card */}

                </ScrollView>
            </SafeAreaView>
            <ProductDetailsCard
                product={product}
                onAddToCart={handleAddToCart}
            />
        </ProductDetailsBackground>
    );
};

export default ProductDetailsScreen;
