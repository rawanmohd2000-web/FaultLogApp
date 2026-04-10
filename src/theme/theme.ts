// Clean Light Professional Theme (Modified for Android colors)
export const theme = {
  colors: {
    // Primary palette (Original Android App Colors)
    primary: '#6200EE',
    primaryLight: '#BB86FC',
    primaryDark: '#3700B3',
    primaryGhost: 'rgba(98, 0, 238, 0.08)',
    
    // Teal accents from original app
    accent: '#03DAC5',
    accentDark: '#018786',

    // Backgrounds
    background: '#F8FAFB',
    surface: 'rgba(255, 255, 255, 0.75)',
    surfaceElevated: 'rgba(255, 255, 255, 0.85)',

    // Text
    textPrimary: '#1A1D26',
    textSecondary: '#6B7280',
    textTertiary: '#9CA3AF',
    textOnPrimary: '#FFFFFF',

    // Borders & Dividers
    border: '#E5E7EB',
    borderLight: '#F3F4F6',
    divider: '#F0F1F3',

    // Status / Priority
    priorityHigh: '#EF4444',
    priorityHighBg: 'rgba(239, 68, 68, 0.10)',
    priorityMedium: '#F59E0B',
    priorityMediumBg: 'rgba(245, 158, 11, 0.10)',
    priorityLow: '#10B981',
    priorityLowBg: 'rgba(16, 185, 129, 0.10)',

    // Feedback
    success: '#10B981',
    successBg: 'rgba(16, 185, 129, 0.10)',
    error: '#EF4444',
    errorBg: 'rgba(239, 68, 68, 0.10)',
    warning: '#F59E0B',

    // Shadows
    shadowColor: '#000000',
  },

  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },

  borderRadius: {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    full: 999,
  },

  typography: {
    h1: {
      fontSize: 28,
      fontWeight: '700' as const,
      lineHeight: 36,
      letterSpacing: -0.5,
    },
    h2: {
      fontSize: 22,
      fontWeight: '600' as const,
      lineHeight: 28,
      letterSpacing: -0.3,
    },
    h3: {
      fontSize: 18,
      fontWeight: '600' as const,
      lineHeight: 24,
    },
    body: {
      fontSize: 16,
      fontWeight: '400' as const,
      lineHeight: 24,
    },
    bodySmall: {
      fontSize: 14,
      fontWeight: '400' as const,
      lineHeight: 20,
    },
    caption: {
      fontSize: 12,
      fontWeight: '500' as const,
      lineHeight: 16,
      letterSpacing: 0.3,
    },
    button: {
      fontSize: 16,
      fontWeight: '600' as const,
      lineHeight: 24,
    },
  },

  shadows: {
    sm: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 3,
      elevation: 2,
    },
    md: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.08,
      shadowRadius: 12,
      elevation: 4,
    },
    lg: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.12,
      shadowRadius: 24,
      elevation: 8,
    },
  },
};

export type Theme = typeof theme;
