import React from 'react';
import { TouchableOpacity, StyleSheet, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { theme } from '../theme';
import { Image } from './Image';
import { Text } from './Text';

interface CategoryPillProps {
    id: string; // '1' or 'cycle', 'road', etc.
    isSelected?: boolean;
    onPress: () => void;
    icon?: string; // The icon name
}

export const CategoryPill: React.FC<CategoryPillProps> = ({ id, isSelected, onPress, icon }) => {
    const isAll = id === '1';
    const Container = isSelected ? LinearGradient : View;

    const containerProps = isSelected ? {
        colors: theme.colors.gradientPrimary,
        start: { x: 0, y: 0 },
        end: { x: 1, y: 1 },
        style: [styles.container, styles.selectedContainer]
    } : {
        style: [styles.container, styles.glassContainer]
    };

    return (
        <TouchableOpacity onPress={onPress} activeOpacity={0.8} style={{ marginRight: 16 }}>
            {/* @ts-ignore */}
            <Container {...containerProps}>
                {isAll ? (
                    <Text className={`font-poppins-bold text-[16px] ${isSelected ? 'text-white' : 'text-white/60'}`}>
                        All
                    </Text>
                ) : (
                    <Image
                        name={icon as any}
                        type="svg"
                        size={24}
                        color={isSelected ? '#FFFFFF' : 'rgba(255, 255, 255, 0.6)'}
                    />
                )}
            </Container>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        width: 50,
        height: 50,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
    selectedContainer: {
        ...theme.shadows.glow,
    },
    glassContainer: {
        backgroundColor: 'rgba(30, 38, 56, 0.5)', // More transparent
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.05)',
    }
});
