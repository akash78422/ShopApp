export const theme = {
    colors: {
        background: '#242C3B', // Dark Navy Background
        surface: '#353F54', // Card Surface
        primary: '#4B4CED', // Vibrant Blue/Purple
        secondary: '#37B6E9', // Cyan
        text: '#FFFFFF', // White text for dark mode
        textLight: '#A0A5B1', // Light Grey for secondary text
        border: '#2C3545',
        success: '#00B894',
        danger: '#FF4757',

        // Gradient definitions (start/end colors)
        gradientPrimary: ['#37B6E9', '#4B4CED'],
        gradientSecondary: ['#353F54', '#242C3B'], // Subtle surface gradient
        gradientGlass: ['rgba(53, 63, 84, 0.6)', 'rgba(53, 63, 84, 0.3)'],

        // Exact Layout Colors
        backgroundDark: '#1E232E', // Deep Charcoal/Navy
    },
    spacing: {
        xs: 4,
        s: 8,
        m: 16,
        l: 24,
        xl: 32,
        xxl: 40,
    },
    typography: {
        fontFamily: 'System',
        size: {
            xs: 12,
            s: 14,
            m: 16,
            l: 20,
            xl: 28,
            xxl: 34,
        },
        weight: {
            regular: '400',
            medium: '500',
            bold: '700',
            heavy: '900',
        },
    },
    shadows: {
        soft: {
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 10 },
            shadowOpacity: 0.3,
            shadowRadius: 20,
            elevation: 10,
        },
        glow: {
            shadowColor: '#4E4AF2',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 8,
            elevation: 5,
        },
    },
};

export type Theme = typeof theme;
