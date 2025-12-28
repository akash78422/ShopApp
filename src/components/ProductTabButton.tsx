import React from 'react';
import { TouchableOpacity, Text } from 'react-native';

interface ProductTabButtonProps {
    isActive: boolean;
    label: string;
    onPress: () => void;
}

export const ProductTabButton: React.FC<ProductTabButtonProps> = ({
    isActive,
    label,
    onPress,
}) => {
    return (
        <TouchableOpacity
            onPress={onPress}
            className={`flex-1 py-4 rounded-2xl items-center justify-center ${isActive ? 'bg-[#2A3241]' : 'bg-[#1E232E]'
                }`}
            style={
                isActive
                    ? {
                        shadowColor: '#000',
                        shadowOffset: { width: 4, height: 4 },
                        shadowOpacity: 0.5,
                        shadowRadius: 5,
                        elevation: 6,
                    }
                    : {
                        shadowColor: '#000',
                        shadowOffset: { width: 2, height: 2 },
                        shadowOpacity: 0.3,
                        shadowRadius: 3,
                        elevation: 2,
                    }
            }
        >
            <Text
                className={`text-lg font-bold ${isActive ? 'text-[#3CA4EB]' : 'text-gray-500'
                    }`}
            >
                {label}
            </Text>
        </TouchableOpacity>
    );
};
