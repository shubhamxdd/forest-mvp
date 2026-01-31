export const colors = {
  primary: {
    main: '#7B68EE',
    light: '#9B88FF',
    dark: '#5B48CE',
    gradient: ['#7B68EE', '#9B88FF'],
  },
  secondary: {
    main: '#FFD166',
    light: '#FFE599',
  },
  background: {
    primary: '#F5F7FA',
    card: '#FFFFFF',
    purple: '#7B68EE',
  },
  text: {
    primary: '#2D3748',
    secondary: '#718096',
    inverse: '#FFFFFF',
  },
  success: '#48BB78',
  error: '#F56565',
  warning: '#ED8936',
  border: '#E2E8F0',
  shadow: '#000000',
} as const;

export type ColorKey = keyof typeof colors;
