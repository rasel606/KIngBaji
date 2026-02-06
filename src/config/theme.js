// Superbaji.club Theme Configuration - Red & Gold Premium Theme

export const theme = {
  // Primary Colors
  colors: {
    // Brand Colors
    primary: '#c8102e',           // Superbaji Red
    primaryDark: '#a00d24',       // Dark Red
    primaryLight: '#e24848',      // Light Red
    
    secondary: '#d4af37',         // Superbaji Gold
    secondaryDark: '#b8941f',     // Dark Gold
    secondaryLight: '#edde6d',    // Light Gold
    
    // Background Colors
    background: {
      primary: '#1a1a2e',         // Main background
      secondary: '#16213e',       // Secondary background
      tertiary: '#0f1419',        // Darker background
      card: '#183859',            // Card background
      modal: '#272f46',           // Modal background
      input: '#132c48',           // Input background
      gradient: 'linear-gradient(135deg, #0f1419 0%, #1a1a2e 50%, #16213e 100%)',
    },
    
    // Text Colors
    text: {
      primary: '#ffffff',         // White
      secondary: '#b1c7e0',       // Light blue
      muted: '#6f8199',           // Muted blue
      highlight: '#90b4ef',       // Highlighted text
      gold: '#d4af37',            // Gold text
      link: '#44cafc',            // Link color
    },
    
    // Status Colors
    status: {
      success: '#4fa920',         // Green
      error: '#dd4749',           // Red
      warning: '#f17913',         // Orange
      info: '#44cafc',            // Light blue
      pending: '#cbb115',         // Yellow
      claimed: '#f17913',         // Orange
      available: '#cbb115',       // Yellow
      completed: '#1fb038',       // Green
      rejected: '#dd4749',        // Red
      expired: '#999999',         // Gray
    },
    
    // Border Colors
    border: {
      primary: '#d4af37',         // Gold border
      secondary: '#212f3c',       // Dark border
      light: '#16213e',           // Light border
      transparent: 'transparent',
    },
    
    // Shadow Colors
    shadow: {
      primary: 'rgba(200, 16, 46, 0.3)',
      secondary: 'rgba(212, 175, 55, 0.3)',
      dark: 'rgba(0, 0, 0, 0.3)',
      light: 'rgba(0, 0, 0, 0.1)',
    },
  },
  
  // Typography
  typography: {
    fontFamily: {
      primary: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif, Helvetica Neue, Helvetica, PingFang SC, Hiragino Sans GB, Heiti SC, Microsoft YaHei, WenQuanYi Micro Hei, sans-serif",
      secondary: "Jost, Roboto, sans-serif",
      bengali: "SolaimanLipi, sans-serif",
    },
    
    fontSize: {
      xs: '2.6666666667vw',       // 10px
      sm: '3.2vw',                // 12px
      base: '3.4666666667vw',     // 13px
      md: '4vw',                  // 15px
      lg: '4.2666666667vw',       // 16px
      xl: '5.3333333333vw',       // 20px
      '2xl': '6.4vw',             // 24px
      '3xl': '8vw',               // 30px
    },
    
    fontWeight: {
      normal: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
    },
    
    lineHeight: {
      tight: 1,
      normal: 1.5,
      relaxed: 1.75,
    },
  },
  
  // Spacing
  spacing: {
    xs: '0.5333333333vw',         // 2px
    sm: '0.8vw',                  // 3px
    md: '1.3333333333vw',         // 5px
    lg: '2.6666666667vw',         // 10px
    xl: '4vw',                    // 15px
    '2xl': '5.3333333333vw',      // 20px
    '3xl': '8vw',                 // 30px
    '4xl': '10.6666666667vw',     // 40px
  },
  
  // Border Radius
  borderRadius: {
    none: '0',
    sm: '0.5333333333vw',         // 2px
    md: '0.8vw',                  // 3px
    lg: '1.3333333333vw',         // 5px
    xl: '2.6666666667vw',         // 10px
    full: '50%',
  },
  
  // Shadows
  shadows: {
    sm: '0 0.2666666667vw 0.8vw rgba(0, 0, 0, 0.1)',
    md: '0 0.2666666667vw 0.8vw rgba(0, 0, 0, 0.3)',
    lg: '0 4px 15px rgba(200, 16, 46, 0.3)',
    xl: '0 6px 20px rgba(200, 16, 46, 0.4)',
    inner: 'inset 0 2px 4px rgba(0, 0, 0, 0.1)',
  },
  
  // Transitions
  transitions: {
    fast: '0.15s ease',
    normal: '0.3s ease',
    slow: '0.5s ease',
  },
  
  // Z-Index
  zIndex: {
    base: 1,
    dropdown: 1000,
    sticky: 1020,
    fixed: 1030,
    modalBackdrop: 7000,
    modal: 8000,
    popover: 8500,
    tooltip: 9000,
    notification: 9001,
    loading: 9003,
  },
  
  // Breakpoints
  breakpoints: {
    xs: '320px',
    sm: '576px',
    md: '768px',
    lg: '992px',
    xl: '1200px',
    '2xl': '1400px',
  },
  
  // Gradients
  gradients: {
    primary: 'linear-gradient(135deg, #c8102e 0%, #a00d24 100%)',
    secondary: 'linear-gradient(135deg, #d4af37 0%, #b8941f 100%)',
    background: 'linear-gradient(135deg, #0f1419 0%, #1a1a2e 50%, #16213e 100%)',
    backgroundVertical: 'linear-gradient(180deg, #0f1419 0%, #1a1a2e 100%)',
    card: 'linear-gradient(135deg, #112f4e 0, #183859 100%)',
    button: 'linear-gradient(180deg, #e24848 0%, #bf2323 100%)',
    buttonSecondary: 'linear-gradient(180deg, #44cafc 0%, #145692 100%)',
    shine: 'linear-gradient(-45deg, transparent 0%, transparent 25%, #1d456d 50%, transparent 75%, transparent 100%)',
  },
  
  // Component Specific Styles
  components: {
    header: {
      height: '13.3333333333vw',
      background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
      borderBottom: '2px solid #d4af37',
      shadow: '0 2px 10px rgba(0, 0, 0, 0.3)',
    },
    
    button: {
      primary: {
        background: 'linear-gradient(135deg, #c8102e 0%, #a00d24 100%)',
        color: '#ffffff',
        border: '2px solid #d4af37',
        shadow: '0 4px 15px rgba(200, 16, 46, 0.3)',
        hoverShadow: '0 6px 20px rgba(200, 16, 46, 0.4)',
      },
      secondary: {
        background: 'linear-gradient(135deg, #d4af37 0%, #b8941f 100%)',
        color: '#1a1a2e',
        border: 'none',
      },
      disabled: {
        background: '#6f8199',
        color: 'rgba(255, 255, 255, 0.5)',
      },
    },
    
    input: {
      background: '#132c48',
      color: '#90b4ef',
      border: '1px solid #16213e',
      focusBorder: '1px solid #d4af37',
      placeholder: '#6f8199',
    },
    
    card: {
      background: '#183859',
      border: '1px solid #16213e',
      shadow: '0 2px 8px rgba(0, 0, 0, 0.2)',
    },
    
    modal: {
      background: '#272f46',
      overlay: 'rgba(0, 0, 0, 0.7)',
      shadow: '0 10px 40px rgba(0, 0, 0, 0.5)',
    },
    
    toolbar: {
      height: '16vw',
      background: '#1a1a2e',
      borderTop: '1px solid #16213e',
    },
  },
  
  // Animation Keyframes
  animations: {
    fadeIn: {
      from: { opacity: 0 },
      to: { opacity: 1 },
    },
    slideUp: {
      from: { transform: 'translateY(20px)', opacity: 0 },
      to: { transform: 'translateY(0)', opacity: 1 },
    },
    slideDown: {
      from: { transform: 'translateY(-20px)', opacity: 0 },
      to: { transform: 'translateY(0)', opacity: 1 },
    },
    spin: {
      from: { transform: 'rotate(0deg)' },
      to: { transform: 'rotate(360deg)' },
    },
    pulse: {
      '0%, 100%': { opacity: 1 },
      '50%': { opacity: 0.5 },
    },
    shine: {
      '0%': { backgroundPosition: '-360% 0%' },
      '100%': { backgroundPosition: '360% 0%' },
    },
  },
};

// Helper function to get theme value
export const getThemeValue = (path) => {
  const keys = path.split('.');
  let value = theme;
  
  for (const key of keys) {
    if (value && typeof value === 'object' && key in value) {
      value = value[key];
    } else {
      return undefined;
    }
  }
  
  return value;
};

// CSS Variables Generator
export const generateCSSVariables = () => {
  return `
    :root {
      /* Primary Colors */
      --color-primary: ${theme.colors.primary};
      --color-primary-dark: ${theme.colors.primaryDark};
      --color-primary-light: ${theme.colors.primaryLight};
      --color-secondary: ${theme.colors.secondary};
      --color-secondary-dark: ${theme.colors.secondaryDark};
      --color-secondary-light: ${theme.colors.secondaryLight};
      
      /* Background Colors */
      --bg-primary: ${theme.colors.background.primary};
      --bg-secondary: ${theme.colors.background.secondary};
      --bg-tertiary: ${theme.colors.background.tertiary};
      --bg-card: ${theme.colors.background.card};
      --bg-modal: ${theme.colors.background.modal};
      --bg-input: ${theme.colors.background.input};
      
      /* Text Colors */
      --text-primary: ${theme.colors.text.primary};
      --text-secondary: ${theme.colors.text.secondary};
      --text-muted: ${theme.colors.text.muted};
      --text-highlight: ${theme.colors.text.highlight};
      --text-gold: ${theme.colors.text.gold};
      
      /* Status Colors */
      --status-success: ${theme.colors.status.success};
      --status-error: ${theme.colors.status.error};
      --status-warning: ${theme.colors.status.warning};
      --status-info: ${theme.colors.status.info};
      
      /* Spacing */
      --spacing-xs: ${theme.spacing.xs};
      --spacing-sm: ${theme.spacing.sm};
      --spacing-md: ${theme.spacing.md};
      --spacing-lg: ${theme.spacing.lg};
      --spacing-xl: ${theme.spacing.xl};
      
      /* Border Radius */
      --radius-sm: ${theme.borderRadius.sm};
      --radius-md: ${theme.borderRadius.md};
      --radius-lg: ${theme.borderRadius.lg};
      --radius-xl: ${theme.borderRadius.xl};
      
      /* Transitions */
      --transition-fast: ${theme.transitions.fast};
      --transition-normal: ${theme.transitions.normal};
      --transition-slow: ${theme.transitions.slow};
    }
  `;
};

export default theme;
