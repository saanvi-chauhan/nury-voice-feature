export const COLORS = {
    // Primary colors
    primary: '#10b981',
    primaryLight: '#34d399',
    primaryDark: '#059669',
    
    // Secondary colors
    secondary: '#3b82f6',
    secondaryLight: '#60a5fa',
    secondaryDark: '#2563eb',
    
    // Accent colors
    accent: '#8b5cf6',
    accentLight: '#a78bfa',
    
    // Status colors
    success: '#10b981',
    warning: '#f59e0b',
    danger: '#ef4444',
    info: '#3b82f6',
    
    // Neutral colors
    white: '#ffffff',
    black: '#000000',
    
    // Gray scale
    gray50: '#f9fafb',
    gray100: '#f3f4f6',
    gray200: '#e5e7eb',
    gray300: '#d1d5db',
    gray400: '#9ca3af',
    gray500: '#6b7280',
    gray600: '#4b5563',
    gray700: '#374151',
    gray800: '#1f2937',
    gray900: '#111827',
    
    // Background colors
    background: '#f9fafb',
    surface: '#ffffff',
    
    // Text colors
    textPrimary: '#1f2937',
    textSecondary: '#6b7280',
    textTertiary: '#9ca3af',
    textLight: '#ffffff',
    
    // Border colors
    border: '#e5e7eb',
    borderLight: '#f3f4f6',
    
    // Gradient colors
    gradientStart: '#4ade80',
    gradientEnd: '#3b82f6',
    
    // Feature colors (for cards/icons)
    featureOrange: '#fed7aa',
    featureBlue: '#bfdbfe',
    featurePurple: '#ddd6fe',
    featureGreen: '#bbf7d0',
    featurePink: '#fbcfe8',
    featureYellow: '#fef3c7',
    
    // Transparent overlays
    overlay: 'rgba(0, 0, 0, 0.5)',
    overlayLight: 'rgba(0, 0, 0, 0.3)',
    overlayDark: 'rgba(0, 0, 0, 0.7)',
    
    // Status bar
    statusBar: '#10b981',
  };
  
  // Color utilities
  export const getColorWithOpacity = (color, opacity) => {
    // Convert hex to rgba
    const hex = color.replace('#', '');
    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);
    
    return `rgba(${r}, ${g}, ${b}, ${opacity})`;
  };
  
  // Theme variants
  export const LIGHT_THEME = {
    background: COLORS.background,
    surface: COLORS.surface,
    text: COLORS.textPrimary,
    textSecondary: COLORS.textSecondary,
    border: COLORS.border,
  };
  
  export const DARK_THEME = {
    background: COLORS.gray900,
    surface: COLORS.gray800,
    text: COLORS.white,
    textSecondary: COLORS.gray400,
    border: COLORS.gray700,
  };