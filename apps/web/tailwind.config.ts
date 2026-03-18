import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Healthcare color palette
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#1677ff', // Ant Design primary blue
          600: '#0958d9',
          700: '#003eb3',
          800: '#002c8c',
          900: '#001d66',
        },
        clinical: {
          critical: '#cf1322',
          urgent: '#d46b08',
          warning: '#d4b106',
          info: '#0958d9',
          normal: '#389e0d',
        },
      },
      spacing: {
        'sidebar-collapsed': '80px',
        'sidebar-expanded': '256px',
      },
    },
  },
  plugins: [],
  // Avoid conflicts with antd
  corePlugins: {
    preflight: false,
  },
};

export default config;
