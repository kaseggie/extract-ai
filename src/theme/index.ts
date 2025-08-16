import { createSystem, defaultConfig } from '@chakra-ui/react';

export const system = createSystem(defaultConfig, {
  theme: {
    tokens: {
      colors: {
        brand: {
          50: { value: '#e6f2ff' },
          100: { value: '#bfdeff' },
          200: { value: '#99caff' },
          300: { value: '#4da3ff' },
          400: { value: '#007bff' },
          500: { value: '#0056b3' },
          600: { value: '#004494' },
          700: { value: '#003375' },
          800: { value: '#002256' },
          900: { value: '#001137' },
        },
      },
    },
  },
});