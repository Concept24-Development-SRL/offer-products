let mix = require('laravel-mix')

require('./nova.mix')

// Other packages load Bootstrap in the CMS, whose utilities (`.p-4`, `.px-3`…) share Tailwind's names and are `!important`.
const important = () => ({ postcssPlugin: 'important', OnceExit: root => root.walkDecls(decl => { decl.important = true }) })
important.postcss = true

mix
  .setPublicPath('dist')
  .js('resources/js/field.js', 'js')
  .vue({ version: 3 })
  .postCss('resources/css/field.css', 'css', [require('tailwindcss'), important])
  .nova('concept24/offer-products')
