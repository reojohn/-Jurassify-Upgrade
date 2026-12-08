import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class', // <-- enable toggling dark mode via class
  content: [
    './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
    './storage/framework/views/*.php',
    './resources/views/**/*.blade.php',
    './resources/js/**/*.{js,jsx,ts,tsx}',
  ],

  theme: {
    extend: {
      fontFamily: {
        sans: ['Figtree', ...defaultTheme.fontFamily.sans],
      },
      keyframes: {
        'bounce-slow': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'spin-slow': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        'bounce-slow': 'bounce-slow 6s infinite',
        'spin-slow': 'spin-slow 20s linear infinite',
      },
      colors: {
        glassBg: 'rgba(255, 255, 255, 0.1)', // original homepage
        background: 'hsl(var(--background) / <alpha-value>)',
        foreground: 'hsl(var(--foreground) / <alpha-value>)',
        card: 'hsl(var(--card) / <alpha-value>)',
        'card-foreground': 'hsl(var(--foreground) / <alpha-value>)',
        popover: 'hsl(var(--card) / <alpha-value>)',
        'popover-foreground': 'hsl(var(--foreground) / <alpha-value>)',
        primary: 'hsl(var(--primary) / <alpha-value>)',
        'primary-foreground': 'hsl(var(--primary-foreground) / <alpha-value>)',
        secondary: 'hsl(var(--muted) / <alpha-value>)',
        'secondary-foreground': 'hsl(var(--foreground) / <alpha-value>)',
        muted: 'hsl(var(--muted) / <alpha-value>)',
        'muted-foreground': 'hsl(var(--muted-foreground) / <alpha-value>)',
        accent: 'hsl(var(--muted) / <alpha-value>)',
        'accent-foreground': 'hsl(var(--foreground) / <alpha-value>)',
        destructive: 'hsl(var(--destructive) / <alpha-value>)',
        'destructive-foreground': 'hsl(0 0% 100% / <alpha-value>)',
        border: 'hsl(var(--border) / <alpha-value>)',
        input: 'hsl(var(--border) / <alpha-value>)',
        ring: 'hsl(var(--ring) / <alpha-value>)',
        sidebar: 'hsl(var(--card) / <alpha-value>)',
        'sidebar-foreground': 'hsl(var(--foreground) / <alpha-value>)',
        'sidebar-primary': 'hsl(var(--primary) / <alpha-value>)',
        'sidebar-primary-foreground': 'hsl(var(--primary-foreground) / <alpha-value>)',
        'sidebar-accent': 'hsl(var(--muted) / <alpha-value>)',
        'sidebar-accent-foreground': 'hsl(var(--foreground) / <alpha-value>)',
        'sidebar-border': 'hsl(var(--border) / <alpha-value>)',
        'sidebar-ring': 'hsl(var(--ring) / <alpha-value>)',
      },
      backdropBlur: {
        sm: '4px',
        md: '10px',
        lg: '20px',
      },
    },
  },

  plugins: [forms],
};
