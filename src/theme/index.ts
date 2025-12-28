export const theme = {
    colors: {
        background: '#242C3B',
        surface: '#353F54',
        primary: '#4B4CED',
        secondary: '#37B6E9',
        text: '#FFFFFF',
        textLight: '#A0A5B1',
        border: '#2C3545',
        success: '#00B894',
        danger: '#FF4757',

        divider: 'rgba(255, 255, 255, 0.1)',
        textDim: 'rgba(255, 255, 255, 0.6)',


        gradientPrimary: ['#37B6E9', '#4B4CED'],
        gradientSecondary: ['#353F54', '#242C3B'],
        gradientGlass: ['rgba(53, 63, 84, 0.6)', 'rgba(53, 63, 84, 0.3)'],

        backgroundDark: '#1E232E',
        backgroundCart: '#1F1D2B',


        cardDetails: '#2B3144',
        tabActive: '#353A4F',
        tabInactive: '#212635',
        footer: '#232939',


        textActive: '#3CA4EB',
        textPrice: '#3C9EEA',
        textInactive: '#6D7485',
        textDesc: '#8FA1B8',
        textMuted: '#9CA3AF',


        gradientAction: ['#34C8E8', '#4E4AF2'],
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
