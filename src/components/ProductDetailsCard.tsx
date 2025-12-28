import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, ViewStyle } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

// Interface matching the product object structure expected
interface Product {
    name: string;
    description: string;
    price: number;
    specs?: Record<string, string | number>;
}

interface ProductDetailsCardProps {
    product: Product;
    onAddToCart?: () => void;
}

const COLORS = {
    cardBg: '#2B3144', // Dark Navy/Charcoal
    tabActiveBg: '#353A4F', // Slightly brighter
    tabInactiveBg: '#212635', // Darker muted
    textActive: '#3CA4EB', // Blue
    textInactive: '#6D7485', // Grey
    textWhite: '#FFFFFF',
    textDesc: '#8FA1B8', // Light Grey
    footerBg: '#232939', // Dark tone for footer
    buttonGradientStart: '#34C8E8',
    buttonGradientEnd: '#4E4AF2',
};

export const ProductDetailsCard: React.FC<ProductDetailsCardProps> = ({ product, onAddToCart }) => {
    const [activeTab, setActiveTab] = useState<'description' | 'specs'>('description');

    return (
        <View
            className="w-full rounded-[40px] overflow-hidden"
            style={{
                backgroundColor: COLORS.cardBg,
                shadowColor: '#000',
                shadowOffset: { width: 0, height: -10 },
                shadowOpacity: 0.3,
                shadowRadius: 20,
                elevation: 15,
                height: 400,
            }}
        >
            {/* Inner Content Padding */}
            <View className="flex-1 px-6 pt-8 pb-4">

                {/* Top Tabs */}
                <View className="flex-row justify-between mb-8">
                    <Pressable
                        onPress={() => setActiveTab('description')}
                        className={`flex-1 items-center justify-center py-4 rounded-2xl mr-3 ${activeTab === 'description' ? 'bg-[#353A4F]' : 'bg-[#212635]'}`}
                        style={activeTab === 'description' ? {
                            shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 5, elevation: 4
                        } : {}}
                    >
                        <Text className={`font-bold text-lg ${activeTab === 'description' ? 'text-[#3CA4EB]' : 'text-[#6D7485]'}`}>
                            Description
                        </Text>
                    </Pressable>

                    <Pressable
                        onPress={() => setActiveTab('specs')}
                        className={`flex-1 items-center justify-center py-4 rounded-2xl ml-3 ${activeTab === 'specs' ? 'bg-[#353A4F]' : 'bg-[#212635]'}`}
                        style={activeTab === 'specs' ? {
                            shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 5, elevation: 4
                        } : {}}
                    >
                        <Text className={`font-bold text-lg ${activeTab === 'specs' ? 'text-[#3CA4EB]' : 'text-[#6D7485]'}`}>
                            Specification
                        </Text>
                    </Pressable>
                </View>

                {/* Title */}
                <Text className="text-white text-2xl font-bold uppercase tracking-wider mb-5">
                    {product.name}
                </Text>

                {/* Description Text */}
                <ScrollView
                    className="flex-1"
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ paddingBottom: 100 }}
                >
                    {activeTab === 'description' ? (
                        <Text className="text-[#8FA1B8] text-base leading-7 text-left">
                            {product.description}
                        </Text>
                    ) : (
                        <View>
                            {/* Simple Logic for Specs placeholder if needed, adhering to strict UI constraints */}
                            {product.specs && Object.entries(product.specs).map(([key, value]) => (
                                <View key={key} className="flex-row justify-between py-2 border-b border-[#353A4F]">
                                    <Text className="text-[#8FA1B8] font-medium">{key}</Text>
                                    <Text className="text-white font-bold">{String(value)}</Text>
                                </View>
                            ))}
                        </View>
                    )}
                </ScrollView>

            </View>

            {/* Bottom Price Bar (Fixed and Full Width) */}
            <View
                className="absolute bottom-0 left-0 right-0 flex-row items-center justify-between px-8 py-5 bg-[#232939] rounded-t-[40px]"
            >
                <Text className="text-[#3CA4EB] text-2xl font-bold" numberOfLines={1} adjustsFontSizeToFit>
                    $ {product.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </Text>

                <Pressable
                    onPress={onAddToCart}
                    className="flex-1 ml-6"
                >
                    <LinearGradient
                        colors={[COLORS.buttonGradientStart, COLORS.buttonGradientEnd]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 0, y: 1 }}
                        className="h-[55px] justify-center items-center rounded-[15px]"
                    >
                        <Text className="text-white font-bold text-lg" numberOfLines={1}>
                            Add to Cart
                        </Text>
                    </LinearGradient>
                </Pressable>
            </View>
        </View>
    );
};
