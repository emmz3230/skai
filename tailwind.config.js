export default {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      fontFamily: {
        dot: ['"DotGothic16"', 'monospace'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        ink: '#000000',
        paper: '#ffffff',
        haze: '#f2f2f2',
        line: '#dcdcdc',
        signal: '#d71921',
      },
      borderRadius: {
        none: '0px',
      },
    },
  },
  plugins: [],
};
