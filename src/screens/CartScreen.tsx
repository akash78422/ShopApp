import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, TextInput, ScrollView } from 'react-native';
import { Text } from '../components/Text';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import Svg, { Path } from 'react-native-svg';
import { SwipeToConfirmButton } from '../components/SwipeToConfirmButton';
import { CartItem } from '../components/CartItem';

const CartScreen = () => {
    const navigation = useNavigation();
    const [promoCode, setPromoCode] = useState('');

    // Static cart items matching the design
    const staticCartItems = [
        {
            id: '1',
            name: 'PEUGEOT- LR01',
            price: 1999.99,
            image: require('../assets/images/whiteCycle.png'),
            quantity: 1,
        },
        {
            id: '2',
            name: 'PILOT - CHROMOLY 520',
            price: 3999.99,
            image: require('../assets/images/blackCycle.png'),
            quantity: 1,
        },
        {
            id: '3',
            name: 'SMITH - Trade',
            price: 120,
            image: require('../assets/images/helmet.png'),
            quantity: 1,
        },
    ];

    // Static pricing values from design
    const subtotal = 6119.99;
    const deliveryFee = 0;
    const discountPercent = 30;
    const total = 4283.99;



    return (
        <SafeAreaView className="flex-1 bg-backgroundDark" edges={['top']}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity
                    onPress={() => navigation.goBack()}
                    style={styles.backButton}
                >
                    <LinearGradient
                        colors={['#34C8E8', '#4E4AF2']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.backButtonGradient}
                    >
                        <Svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <Path
                                d="M15 18L9 12L15 6"
                                stroke="#FFFFFF"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </Svg>
                    </LinearGradient>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>My Shopping Cart</Text>
                <View style={styles.headerSpacer} />
            </View>

            <ScrollView
                style={{ flex: 1 }}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={[styles.scrollContent, { paddingBottom: 120 }]}
            >
                {/* Cart Items */}
                <View style={styles.cartItemsContainer}>
                    {staticCartItems.map((item) => (
                        <CartItem
                            key={item.id}
                            id={item.id}
                            name={item.name}
                            price={item.price}
                            image={item.image}
                            quantity={item.quantity}
                        />
                    ))}
                </View>

                {/* Free Shipping Message */}
                <Text style={styles.freeShippingText}>
                    Your cart qualifies for free shipping
                </Text>

                {/* Promo Code Section */}
                <View style={styles.promoContainer}>
                    <TextInput
                        value={promoCode}
                        onChangeText={setPromoCode}
                        placeholder="Bike30"
                        placeholderTextColor="rgba(255, 255, 255, 0.6)"
                        style={styles.promoInput}
                    />
                    <TouchableOpacity
                        style={styles.applyButton}
                        activeOpacity={0.8}
                    >
                        <LinearGradient
                            colors={['#34C8E8', '#4E4AF2']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            style={styles.applyButtonGradient}
                        >
                            <Text style={styles.applyButtonText}>Apply</Text>
                        </LinearGradient>
                    </TouchableOpacity>
                </View>

                {/* Pricing Summary */}
                <View style={styles.pricingSummary}>
                    <View style={styles.priceRow}>
                        <Text style={styles.priceLabel}>Subtotal:</Text>
                        <Text style={styles.priceValue}>${subtotal.toLocaleString()}</Text>
                    </View>

                    <View style={styles.priceRow}>
                        <Text style={styles.priceLabel}>Delivery Fee:</Text>
                        <Text style={styles.priceValue}>${deliveryFee}</Text>
                    </View>

                    <View style={styles.priceRow}>
                        <Text style={styles.priceLabel}>Discount:</Text>
                        <Text style={styles.priceValue}>{discountPercent}%</Text>
                    </View>

                    <View style={styles.totalRow}>
                        <Text style={styles.totalLabel}>Total:</Text>
                        <Text style={styles.totalValue}>${total.toLocaleString()}</Text>
                    </View>
                </View>

                {/* Swipe to Confirm Checkout Button */}
                <View style={styles.checkoutButton}>
                    <SwipeToConfirmButton
                        text="Checkout"
                        onConfirm={() => {
                            console.log('Checkout confirmed!');
                            // Add your checkout logic here
                        }}
                    />
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#1F1D2B',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 24,
        paddingTop: 24,
        paddingBottom: 16,
    },
    backButton: {
        width: 50,
        height: 50,
    },
    backButtonGradient: {
        width: '100%',
        height: '100%',
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
    headerTitle: {
        flex: 1,
        fontSize: 20,
        fontWeight: '700',
        color: '#FFFFFF',
        textAlign: 'center',
        fontFamily: 'Poppins-Bold',
    },
    headerSpacer: {
        width: 50,
    },
    scrollContent: {
        paddingBottom: 24,
    },
    cartItemsContainer: {
        paddingHorizontal: 24,
    },
    freeShippingText: {
        fontSize: 14,
        color: '#9CA3AF',
        textAlign: 'center',
        marginTop: 8,
        marginBottom: 16,
        fontFamily: 'Poppins-Regular',
    },

    promoContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginHorizontal: 24,
        marginBottom: 24,
        height: 44,
        backgroundColor: '#242C3B',
        borderRadius: 8,
        shadowColor: '#181E29',
        shadowOffset: { width: 4, height: 10 },
        shadowOpacity: 1,
        shadowRadius: 15,
        elevation: 8,
    },
    promoInput: {
        flex: 1,
        height: '100%',
        paddingHorizontal: 16,
        color: '#FFFFFF',
        fontSize: 16,
        fontFamily: 'Poppins-Regular',
        backgroundColor: 'transparent',
    },
    applyButton: {
        width: 114,
        height: 44,
        borderRadius: 10,
    },
    applyButtonGradient: {
        width: '100%',
        height: '100%',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 10,
    },
    applyButtonText: {
        fontSize: 13,
        fontWeight: '700',
        color: '#FFFFFF',
        fontFamily: 'Poppins-Bold',
    },
    pricingSummary: {
        paddingHorizontal: 24,
        marginBottom: 24,
    },
    priceRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    priceLabel: {
        fontSize: 15,
        color: '#FFFFFF',
        fontFamily: 'Poppins-Regular',
        fontWeight: '500',
    },
    priceValue: {
        fontSize: 15,
        fontWeight: '400',
        color: '#FFFFFF',
        fontFamily: 'Poppins-Regular',
    },
    totalRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 8,
        alignItems: 'center',
    },
    totalLabel: {
        fontSize: 15,
        fontWeight: '500',
        color: '#FFFFFF',
        fontFamily: 'Poppins-Bold',
    },
    totalValue: {
        fontSize: 17,
        fontWeight: '700',
        color: '#3B9EFF',
        fontFamily: 'Poppins-Bold',
        lineHeight: 32,
        paddingVertical: 4,
    },
    checkoutButton: {
        marginBottom: 24,
        width: 174,
        alignSelf: 'center',
    },
});

export default CartScreen;
