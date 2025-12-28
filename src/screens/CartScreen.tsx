import React from 'react';
import { View, StyleSheet, FlatList, SafeAreaView, Image, TouchableOpacity } from 'react-native';
import { Text } from '../components/Text';
import { useSelector, useDispatch } from 'react-redux';
import { selectCartItems, selectCartTotal, removeFromCart, updateQuantity } from '../store/slices/cartSlice';
import { theme } from '../theme';
import { Button } from '../components/Button';
import { PriceTag } from '../components/PriceTag';
import { CartItem } from '../types';

const CartScreen = () => {
    const dispatch = useDispatch();
    const cartItems = useSelector(selectCartItems);
    const total = useSelector(selectCartTotal);

    const deliveryFee = cartItems.length > 0 ? 50.00 : 0;
    const grandTotal = total + deliveryFee;

    const handleIncrement = (item: CartItem) => {
        dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }));
    };

    const handleDecrement = (item: CartItem) => {
        if (item.quantity > 1) {
            dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }));
        } else {
            dispatch(removeFromCart(item.id));
        }
    };

    const renderItem = ({ item }: { item: CartItem }) => (
        <View className="flex-row bg-surface p-2 rounded-2xl mb-4 items-center border border-white/5">
            <View className="w-[60px] h-[60px] bg-black/20 rounded-xl mr-4 p-1">
                <Image source={{ uri: item.image }} className="w-full h-full" resizeMode="contain" />
            </View>
            <View className="flex-1">
                <Text variant="body" className="font-bold mb-0.5" numberOfLines={1}>{item.name}</Text>
                <Text variant="small" className="text-textLight">{item.category} Bike</Text>
                <PriceTag price={item.price} size="s" className="mt-1" />
            </View>
            <View className="flex-row items-center bg-background rounded-lg border border-border">
                <TouchableOpacity className="px-2.5 py-1.5" onPress={() => handleDecrement(item)}>
                    <Text variant="body">-</Text>
                </TouchableOpacity>
                <Text variant="body" className="px-2 font-bold">{item.quantity}</Text>
                <TouchableOpacity className="px-2.5 py-1.5" onPress={() => handleIncrement(item)}>
                    <Text variant="body">+</Text>
                </TouchableOpacity>
            </View>
        </View>
    );

    return (
        <SafeAreaView className="flex-1 bg-background">
            <View className="p-6 pb-4">
                <Text variant="h2">My Cart</Text>
            </View>

            <FlatList
                data={cartItems}
                keyExtractor={item => item.id}
                contentContainerStyle={{ paddingHorizontal: 16 }}
                renderItem={renderItem}
                ListEmptyComponent={
                    <View className="p-8 items-center">
                        <Text variant="body" className="text-textLight">Your cart is empty</Text>
                    </View>
                }
            />

            {cartItems.length > 0 && (
                <View className="p-6 bg-surface rounded-t-3xl shadow-lg elevation-8">
                    <View className="flex-row justify-between mb-2">
                        <Text variant="body" className="text-textLight">Subtotal</Text>
                        <PriceTag price={total} size="s" />
                    </View>
                    <View className="flex-row justify-between mb-2">
                        <Text variant="body" className="text-textLight">Delivery</Text>
                        <PriceTag price={deliveryFee} size="s" />
                    </View>
                    <View className="flex-row justify-between mt-2 mb-6 pt-4 border-t border-border">
                        <Text variant="h4">Total</Text>
                        <PriceTag price={grandTotal} size="l" />
                    </View>

                    <Button title="Checkout" />
                </View>
            )}
        </SafeAreaView>
    );
};

export default CartScreen;
