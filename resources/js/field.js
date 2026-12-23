import ElementUI from 'element-plus';
import 'element-plus/theme-chalk/index.css';
import 'element-plus/theme-chalk/dark/css-vars.css';
import en from 'element-plus/es/locale/lang/en';
import InstantSearch from 'vue-instantsearch/vue3/es';

import 'tailwindcss/base.css';
import 'tailwindcss/components.css';
import 'tailwindcss/utilities.css';

import IndexField from './components/IndexField'
import DetailField from './components/DetailField'
import FormField from './components/FormField'

Nova.booting((app, store) => {
    app.use(InstantSearch);
    app.use(ElementUI, {en});
    app.component('index-offer-products', IndexField)
    app.component('detail-offer-products', DetailField)
    app.component('form-offer-products', FormField)
})
