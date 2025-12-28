import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { RootStackParamList, MainTabParamList, HomeStackParamList } from './types';
import { theme } from '../theme';
import { Image } from '../components/Image';

import HomeScreen from '../screens/HomeScreen';
import CartScreen from '../screens/CartScreen';
import ProductDetailsScreen from '../screens/ProductDetailsScreen';

// Placeholder Screens
const ProfileScreen = () => (
    <View className="flex-1 bg-background items-center justify-center">
        <Text className="text-xl font-bold text-text">Profile Screen</Text>
    </View>
);

const MapScreen = () => (
    <View className="flex-1 bg-background items-center justify-center">
        <Text className="text-xl font-bold text-text">Map Screen</Text>
    </View>
);

const DocsScreen = () => (
    <View className="flex-1 bg-background items-center justify-center">
        <Text className="text-xl font-bold text-text">Docs Screen</Text>
    </View>
);

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();
const HomeStack = createNativeStackNavigator<HomeStackParamList>();

function HomeStackNavigator() {
    return (
        <HomeStack.Navigator screenOptions={{ headerShown: false }}>
            <HomeStack.Screen name="Home" component={HomeScreen} />
        </HomeStack.Navigator>
    );
}

import { ActiveTabShape } from '../components/ActiveTabShape';
import { TabBarBackground } from '../components/TabBarBackground';
import { TabItem } from './TabItem';

// ... (previous imports)

const CustomTabBar = ({ state, descriptors, navigation }: any) => {
    return (
        <View className="absolute bottom-0 left-0 right-0 h-[90px]" style={{ overflow: 'visible' }}>
            {/* Gradient Background Layer */}
            <TabBarBackground />

            {/* Tab Content Layer */}
            <View className="flex-1 flex-row items-center justify-around pb-6" style={{ overflow: 'visible' }}>
                {state.routes.map((route: any, index: number) => {
                    const { options } = descriptors[route.key];
                    const isFocused = state.index === index;

                    const onPress = () => {
                        const event = navigation.emit({
                            type: 'tabPress',
                            target: route.key,
                            canPreventDefault: true,
                        });

                        if (!isFocused && !event.defaultPrevented) {
                            navigation.navigate(route.name);
                        }
                    };

                    // Icon Mapping
                    let iconName = 'cycle';
                    if (route.name === 'Map') iconName = 'map';
                    if (route.name === 'CartStack') iconName = 'cart';
                    if (route.name === 'Profile') iconName = 'person';
                    if (route.name === 'Docs') iconName = 'docs';

                    return (
                        <TabItem
                            key={index}
                            isFocused={isFocused}
                            onPress={onPress}
                            iconName={iconName}
                        />
                    );
                })}
            </View>
        </View>
    );
};

function MainTabNavigator() {
    return (
        <Tab.Navigator
            tabBar={props => <CustomTabBar {...props} />}
            screenOptions={{
                headerShown: false,
                tabBarStyle: {
                    position: 'absolute',
                    backgroundColor: 'transparent',
                    borderTopWidth: 0,
                    elevation: 0,
                }
            }}
        >
            <Tab.Screen name="HomeStack" component={HomeStackNavigator} options={{ title: 'Home' }} />
            <Tab.Screen name="Map" component={MapScreen} />
            <Tab.Screen name="CartStack" component={CartScreen} options={{ title: 'Cart' }} />
            <Tab.Screen name="Profile" component={ProfileScreen} />
            <Tab.Screen name="Docs" component={DocsScreen} />
        </Tab.Navigator>
    );
}

export default function AppNavigator() {
    return (
        <NavigationContainer>
            <Stack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
                <Stack.Screen name="MainTabs" component={MainTabNavigator} />
                <Stack.Screen name="ProductDetails" component={ProductDetailsScreen} />
                <Stack.Screen name="Cart" component={CartScreen} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}
