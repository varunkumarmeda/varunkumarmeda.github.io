/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        serif: ['Newsreader', 'Georgia', 'Cambria', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['IBM Plex Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        paper: {
          DEFAULT: '#FBF9F5',
          muted: '#F2EFE9',
          border: '#E5E0D5',
        },
        obsidian: {
          DEFAULT: '#121211',
          muted: '#1B1B19',
          border: '#2A2926',
        },
      },
    },
  },
  plugins: [],
};
