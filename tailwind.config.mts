import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#3e7ccc',
        },
        accent: {
          DEFAULT: '#f5b400',
        },
      },
    },
  },
  plugins: [],
};

export default config;
