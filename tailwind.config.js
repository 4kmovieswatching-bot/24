/** Tailwind v3 config for the city explorer pages (Surat, Ahmedabad) only. */
module.exports = {
  // Every class becomes ".explorer-root .class", so nothing outside the explorer pages is touched.
  important: '.explorer-root',
  // Only the city explorer files are scanned (shared components + one small wrapper and page per city).
  content: [
    './src/app/**/surat/**/*.{js,jsx}',
    './src/app/**/ahmedabad/**/*.{js,jsx}',
    './src/app/**/vadodara/**/*.{js,jsx}',
    './src/app/**/rajkot/**/*.{js,jsx}',
    './src/components/city/**/*.{js,jsx}',
    './src/components/SuratExplorer.jsx',
    './src/components/AhmedabadExplorer.jsx',
    './src/components/VadodaraExplorer.jsx',
    './src/components/RajkotExplorer.jsx',
  ],
  // Keep the rest of the site's styles (globals.css) as they are.
  corePlugins: { preflight: false },
  theme: {
    extend: {
      colors: {
        navy: { deep: '#0b2350', DEFAULT: '#1b3a7a', light: '#24478f' },
        gold: { DEFAULT: '#f28c1b', hover: '#d9730a' },
        cream: '#fdf1dc',
      },
    },
  },
  plugins: [],
};
