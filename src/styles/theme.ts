import { useColorScheme } from 'react-native';

export const COLORS = {
  light: {
    primary: '#6366F1',
    primaryLight: '#818CF8',
    secondary: '#EC4899',
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
    background: '#FFFFFF',
    surface: '#F9FAFB',
    text: '#111827',
    textSecondary: '#6B7280',
    border: '#E5E7EB',
    divider: '#F3F4F6',
    card: '#FFFFFF',
  },
  dark: {
    primary: '#818CF8',
    primaryLight: '#A5B4FC',
    secondary: '#F472B6',
    success: '#34D399',
    warning: '#FBBF24',
    error: '#F87171',
    background: '#0F172A',
    surface: '#1E293B',
    text: '#F8FAFC',
    textSecondary: '#94A3B8',
    border: '#334155',
    divider: '#1E293B',
    card: '#1E293B',
  },
};

export const GRADIENTS = {
  light: {
    income: ['#10B981', '#34D399'],
    expense: ['#EF4444', '#F87171'],
    primary: ['#6366F1', '#818CF8'],
    secondary: ['#EC4899', '#F472B6'],
  },
  dark: {
    income: ['#059669', '#10B981'],
    expense: ['#DC2626', '#EF4444'],
    primary: ['#4F46E5', '#6366F1'],
    secondary: ['#BE185D', '#DB2777'],
  },
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
};

export const BORDER_RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
};

export const FONT_SIZES = {
  xs: 12,
  sm: 14,
  base: 16,
  lg: 18,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

export const FONT_WEIGHTS = {
  light: '300' as const,
  regular: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
};

export const useTheme = () => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  return {
    colors: isDark ? COLORS.dark : COLORS.light,
    gradients: isDark ? GRADIENTS.dark : GRADIENTS.light,
    isDark,
  };
};