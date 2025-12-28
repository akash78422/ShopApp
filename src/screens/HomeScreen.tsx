import React, { useState } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity, Image as RNImage } from 'react-native';
import { Image as CustomImage } from '../components/Image';
import { Text } from '../components/Text';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { theme } from '../theme';
import { CATEGORIES, PRODUCTS } from '../data/mockData';
import { CategoryPill } from '../components/CategoryPill';
import { ProductCard } from '../components/ProductCard';
import { BackgroundLayout } from '../components/BackgroundLayout';
import { PromoCard } from '../components/PromoCard';

type HomeNavigationProp = NativeStackNavigationProp<RootStackParamList>;

const HomeScreen = () => {
    const navigation = useNavigation<HomeNavigationProp>();
    const [selectedCategory, setSelectedCategory] = useState('1');

    const filteredProducts = selectedCategory === '1'
        ? PRODUCTS
        : PRODUCTS.filter(p => p.category === CATEGORIES.find(c => c.id === selectedCategory)?.name);

    return (
        <BackgroundLayout>
            <SafeAreaView className="flex-1" edges={['top']}>
                <View className="flex-row justify-between items-center px-6 pt-6 pb-4">
                    <Text className="font-poppins-bold text-[20px] leading-[20px] text-white">Choose Your Bike</Text>
                    <TouchableOpacity className="rounded-xl shadow-md" style={theme.shadows.glow}>
                        <LinearGradient
                            colors={theme.colors.gradientPrimary}
                            className="w-[44px] h-[44px] rounded-xl items-center justify-center"
                        >
                            <CustomImage name="search" type="svg" size={20} color="#FAFEFF" />
                        </LinearGradient>
                    </TouchableOpacity>
                </View>

                <FlatList
                    ListHeaderComponent={
                        <>
                            <PromoCard />
                            <View className="mb-6">
                                <FlatList
                                    horizontal
                                    showsHorizontalScrollIndicator={false}
                                    data={CATEGORIES}
                                    keyExtractor={item => item.id}
                                    contentContainerStyle={{ paddingHorizontal: 24, height: 85, alignItems: 'flex-end' }}
                                    renderItem={({ item, index }) => (
                                        <View style={{ marginBottom: index * 8 }}>
                                            <CategoryPill
                                                id={item.id}
                                                icon={item.id}
                                                isSelected={selectedCategory === item.id}
                                                onPress={() => setSelectedCategory(item.id)}
                                            />
                                        </View>
                                    )}
                                />
                            </View>
                        </>
                    }
                    data={filteredProducts}
                    numColumns={2}
                    keyExtractor={item => item.id}
                    contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 100 }}
                    columnWrapperStyle={{ justifyContent: 'space-between', gap: 12 }}
                    showsVerticalScrollIndicator={false}
                    renderItem={({ item, index }) => (
                        <View style={{ flex: 1, marginTop: index % 2 === 0 ? 40 : 0 }}>
                            <ProductCard
                                product={item}
                                onPress={() => navigation.navigate('ProductDetails', { product: item })}
                            />
                        </View>
                    )}
                />
            </SafeAreaView>
        </BackgroundLayout>
    );
};

export default HomeScreen;
