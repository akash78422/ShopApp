import { NavigatorScreenParams } from '@react-navigation/native';
import { Product } from '../types';

export type RootStackParamList = {
    MainTabs: NavigatorScreenParams<MainTabParamList>;
    ProductDetails: { product: Product };
    Cart: undefined;
};

export type MainTabParamList = {
    HomeStack: undefined;
    Map: undefined;
    CartStack: undefined;
    Profile: undefined;
    Docs: undefined;
};

export type HomeStackParamList = {
    Home: undefined;
};
