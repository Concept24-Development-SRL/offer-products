import IndexField from './components/IndexField'
import DetailField from './components/DetailField'
import FormField from './components/FormField'

Nova.booting((app, store) => {
    app.component('index-offer-products', IndexField)
    app.component('detail-offer-products', DetailField)
    app.component('form-offer-products', FormField)
})
