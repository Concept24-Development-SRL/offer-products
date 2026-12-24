const shades = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]
const palette = name => Object.fromEntries(shades.map(s => [s, `rgba(var(--colors-${name}-${s}), <alpha-value>)`]))

/** Nova's own palette (light, dark and the brand colour set in the CMS); every class works only inside `.offer-picker`. */
module.exports = {
  content: ['./resources/js/**/*.{js,vue}'],
  important: '.offer-picker',
  darkMode: 'class',
  corePlugins: { preflight: false },
  theme: {
    extend: {
      colors: { primary: palette('primary'), gray: palette('gray'), red: palette('red'), green: palette('green') },
    },
  },
}
