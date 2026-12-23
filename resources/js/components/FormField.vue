<template>
    <DefaultField
        :field="field"
        :errors="errors"
        :show-help-text="showHelpText"
        :full-width-content="fullWidthContent"
    >
        <template #field>
            <div class="text-right">
                <button type="button"  class="border text-left appearance-none cursor-pointer rounded text-sm font-bold focus:outline-none focus:ring ring-primary-200 dark:ring-gray-600 relative disabled:cursor-not-allowed inline-flex items-center justify-center shadow h-9 px-3 bg-primary-500 border-primary-500 hover:[&:not(:disabled)]:bg-primary-400 hover:[&:not(:disabled)]:border-primary-400 text-white dark:text-gray-900" @click="toggle_products">Cauta produse</button>
            </div>

            <div>
                <table class="w-full divide-y divide-gray-100 dark:divide-gray-900">
                    <thead class="bg-gray-50 dark:bg-gray-800">
                    <tr>
                        <th class="text-left o1-uppercase o1-pl-5  text-gray-500 o1-tracking-wide table-head"></th>
                        <th class="text-left o1-uppercase o1-pl-5  text-gray-500 o1-tracking-wide table-head">Cod</th>
                        <th class="text-left  o1-px-2 o1-whitespace-nowrap o1-uppercase text-gray-500 o1-tracking-wide table-head">
                            <span class="o1-py-2">Denumire</span>
                        </th>
                        <th class="text-left o1-px-2 o1-whitespace-nowrap o1-uppercase text-gray-500 o1-tracking-wide table-head">
                            <span>Pret de lista</span>
                        </th>
                        <th class="text-left o1-px-2 o1-whitespace-nowrap o1-uppercase text-gray-500 o1-tracking-wide table-head">
                            <span>Pret vanzare</span>
                        </th>
                        <th class="text-left o1-whitespace-nowrap o1-uppercase text-gray-500 o1-tracking-wide table-head">
                            <span>Pret client</span>
                        </th>
                        <th class="text-left o1-whitespace-nowrap o1-uppercase text-gray-500 o1-tracking-wide table-head">
                            <span>Cant.</span>
                        </th>
                        <th class="text-left o1-whitespace-nowrap o1-uppercase text-gray-500 o1-tracking-wide table-head">
                            <span>Discount / Adaos</span>
                        </th>
                        <th class="text-left o1-whitespace-nowrap o1-uppercase text-gray-500 o1-tracking-wide table-head">
                            <span>Total</span>
                        </th>
                        <th class="uppercase tracking-wide table-head">
                            <span class="sr-only"></span>
                        </th>
                    </tr>
                    </thead>
                    <tbody class="o1-divide-y o1-divide-gray-100 dark:o1-divide-gray-700">
                    <tr class="group" v-for="cart_item in this.cart_data.data.items">
                        <td class="text-center">
                            <img :src="cart_item.attributes.image" class="img-responsive rounded" width="50" />
                        </td>
                        <td class="text-left o1-py-2 o1-border-t border-gray-100 dark:border-gray-700 o1-px-2 o1-cursor-pointer td-fit o1-pl-5 o1-pr-5 dark:bg-gray-800 group-hover:bg-gray-50 dark:group-hover:bg-gray-900">
                            {{ cart_item.sku }}
                        </td>
                        <td class="o1-px-2 o1-py-2 o1-whitespace-nowrap o1-cursor-pointer dark:bg-gray-800 group-hover:bg-gray-50 dark:group-hover:bg-gray-900">
                            {{ cart_item.name }}
                        </td>
                        <td class="o1-px-2 o1-py-2 o1-whitespace-nowrap o1-cursor-pointer dark:bg-gray-800 group-hover:bg-gray-50 dark:group-hover:bg-gray-900">
                            {{ formatPrice(cart_item.attributes.price_list) }}
                        </td>
                        <td class="o1-px-2 o1-py-2 o1-whitespace-nowrap o1-cursor-pointer dark:bg-gray-800 group-hover:bg-gray-50 dark:group-hover:bg-gray-900">
                            {{ formatPrice(cart_item.attributes.unit_price) }}
                        </td>
                        <td class="o1-px-2 o1-py-2 o1-whitespace-nowrap o1-cursor-pointer dark:bg-gray-800 group-hover:bg-gray-50 dark:group-hover:bg-gray-900">
                            <input type="number" step="0.01" class="w-full form-control form-input form-control-bordered" v-model="cart_item.price" @change="editCartItemQty(cart_item)">
                            <div><small> Pret minim: {{formatPrice(cart_item.attributes.agent_price)}}</small></div>
                        </td>
                        <td class="o1-px-2 o1-py-2 o1-whitespace-nowrap o1-cursor-pointer dark:bg-gray-800 group-hover:bg-gray-50 dark:group-hover:bg-gray-900">
                            <input type="number" class="w-full form-control form-input form-control-bordered" v-model="cart_item.quantity" @change="editCartItemQty(cart_item)">
                            <div><small>Stoc: {{cart_item.stock}}</small></div>
                        </td>
                        <td class="o1-px-2 o1-py-2 o1-whitespace-nowrap o1-cursor-pointer dark:bg-gray-800 group-hover:bg-gray-50 dark:group-hover:bg-gray-900">
                            {{ formatPrice((cart_item.discount)*(-1)) }}
                        </td>
                        <td class="o1-px-2 o1-py-2 o1-whitespace-nowrap o1-cursor-pointer dark:bg-gray-800 group-hover:bg-gray-50 dark:group-hover:bg-gray-900 text-xs">
                            {{ formatPrice(cart_item.total) }}
                        </td>
                        <td class="o1-py-2 o1-cursor-pointer o1-px-2 td-fit o1-text-right o1-align-middle dark:bg-gray-800 group-hover:bg-gray-50 dark:group-hover:bg-gray-900">
                            <div class="o1-flex o1-items-center o1-justify-end o1-space-x-0 text-gray-400">
                                <button type="button" class="toolbar-button hover:o1-text-primary-500 o1-px-2 disabled:o1-opacity-50 disabled:o1-pointer-events-none v-popper--has-tooltip" @click="deleteCartItem(cart_item.id)">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                                         stroke="currentColor" width="24" height="24" class="inline-block"
                                         role="presentation">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                                    </svg>
                                </button>
                            </div>
                        </td>
                    </tr>
                    </tbody>

                    <thead class="bg-gray-50 dark:bg-gray-800">
                    <tr v-show="cart_data.data.total_quantity>0">
                        <th colspan="6"></th>
                        <th class="text-left o1-px-2 o1-whitespace-nowrap o1-uppercase text-gray-500 o1-tracking-wide o1-py-2 mt-1">Discount suplimentar</th>
                        <th class="text-left o1-px-2 o1-py-2">
                            <input type="number" min="0" step="0.01" class="w-1/2 form-control form-input form-control-bordered py-2" v-model="cart_data.data.general_discount" @change="editOfferDiscount()">
                        </th>
                        <td></td>
                        <td></td>
                    </tr>
                    <tr v-show="cart_data.data.discount!=0 && cart_data.data.total_quantity>0">
                        <th colspan="6"></th>
                        <th class="text-left o1-px-2 o1-whitespace-nowrap o1-uppercase text-gray-500 o1-tracking-wide o1-py-2">
                            <span v-if="cart_data.data.discount>0" class="text-danger">DISCOUNT OFERTA</span>
                            <span v-else class="text-success">ADAOS OFERTA</span>
                        </th>
                        <th class="text-left uppercase tracking-wide px-2 py-2" :class="(cart_data.data.discount>0)?'text-danger':'text-success'">
                            {{ formatPrice(cart_data.data.discount*(-1)) }}
                        </th>
                        <th></th>
                        <th></th>
                    </tr>
                    <tr>
                        <th colspan="6"></th>
                        <th class="text-left o1-px-2 o1-whitespace-nowrap o1-uppercase text-gray-500 o1-tracking-wide o1-py-2">
                            TOTAL OFERTA
                        </th>
                        <th class="text-left uppercase tracking-wide px-2 py-2 text-xl">
                            {{ formatPrice(cart_data.data.total)}}
                        </th>
                        <th></th>
                        <th></th>
                    </tr>
                    </thead>
                </table>

                <el-drawer v-model="show_products" title="I am the title" :with-header="false" :with-footer="true">

                    <ais-instant-search :search-client="searchClient" :index-name="this.field.value.algolia.index">

                        <ais-configure
                            :filters="'__soft_deleted:0'"
                        >
                        </ais-configure>

                        <div class="row">
                            <div class="col-3">
                                <table class="w-full divide-y divide-gray-100 dark:divide-gray-900">
                                    <thead class="bg-gray-50 dark:bg-gray-800">
                                    <tr>
                                        <th class="text-left text-xxs o1-uppercase o1-pl-5  text-gray-500 o1-tracking-wide table-head"></th>
                                        <th class="text-left text-xxs o1-uppercase o1-pl-5  text-gray-500 o1-tracking-wide table-head">Cod</th>
                                        <th class="text-center align-text-top text-xxs o1-uppercase o1-pl-5  text-gray-500 o1-tracking-wide table-head">Cant</th>
                                        <th class="text-right text-xxs o1-uppercase o1-pl-5 text-gray-500 o1-tracking-wide table-head">Pret</th>
                                        <th class="text-right text-xxs o1-uppercase o1-pl-5 text-gray-500 o1-tracking-wide table-head">Total</th>
                                        <th class="text-right text-xxs o1-uppercase o1-pl-5 text-gray-500 o1-tracking-wide table-head"></th>
                                    </tr>
                                    </thead>
                                    <tbody class="o1-divide-y o1-divide-gray-100 dark:o1-divide-gray-700">
                                    <tr class="group" v-for="cart_item in this.cart_data.data.items" v-if="cart_data.data.total_quantity>0">
                                        <td class="text-left"><img :src="cart_item.attributes.image" class="img-responsive rounded" width="50" /></td>
                                        <td class="text-left text-xxs o1-py-2 o1-border-t border-gray-100 dark:border-gray-700  o1-cursor-pointer td-fit o1-pl-5 dark:bg-gray-800 group-hover:bg-gray-50 dark:group-hover:bg-gray-900">{{ cart_item.sku }}</td>
                                        <td class="text-center text-xxs o1-py-2 o1-border-t border-gray-100 dark:border-gray-700  o1-cursor-pointer td-fit o1-pl-5 dark:bg-gray-800 group-hover:bg-gray-50 dark:group-hover:bg-gray-900">{{ cart_item.quantity }}</td>
                                        <td class="text-right text-xxs o1-py-2 o1-border-t border-gray-100 dark:border-gray-700  o1-cursor-pointer td-fit o1-pl-5 dark:bg-gray-800 group-hover:bg-gray-50 dark:group-hover:bg-gray-900">{{ formatPrice(cart_item.price) }}</td>
                                        <td class="text-right text-xxs o1-py-2 o1-border-t border-gray-100 dark:border-gray-700  o1-cursor-pointer td-fit o1-pl-5 dark:bg-gray-800 group-hover:bg-gray-50 dark:group-hover:bg-gray-900">{{ formatPrice(cart_item.total) }}</td>
                                        <td class="text-right o1-py-2 o1-cursor-pointer td-fit o1-text-right o1-align-middle dark:bg-gray-800 group-hover:bg-gray-50 dark:group-hover:bg-gray-900">
                                            <div class="o1-flex o1-items-center o1-justify-end o1-space-x-0 text-gray-400">
                                                <button type="button" class="text-xxs toolbar-button hover:o1-text-primary-500 o1-px-2 disabled:o1-opacity-50 disabled:o1-pointer-events-none v-popper--has-tooltip" @click="deleteCartItem(cart_item.id)">
                                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                                                         stroke="currentColor" width="18" height="18" class="inline-block"
                                                         role="presentation">
                                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                                              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                                                    </svg>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr class="bg-gray-50 dark:bg-gray-800" v-else>
                                        <td colspan="9" class="text-center text-red-500 o1-py-2 text-xxs">
                                            Adauga produse la oferta
                                        </td>
                                    </tr>
                                    </tbody>
                                </table>
                            </div>
                            <div class="col">

                                <div class="mb-2">
                                    <ais-search-box placeholder="Cauta produs"></ais-search-box>
                                </div>

                                <div class="mb-2">
                                    <ais-hits :class-names="{
                                            'ais-Hits': '',
                                            'ais-Hits-list': 'row equal-height',
                                            'ais-Hits-item': 'col-3 rounded'
                                        }">
                                        <template v-slot:item="{ item, index }">
                                            <div>
                                                <img :src="item.gallery[0].image_path" :alt="item.title.ro" class="figure-img rounded h-100" />
                                            </div>
                                            <div class="flex">
                                                <div class="w-1/2 uppercase tracking-wide text-sm text-indigo-800 mb-2 ml-4 font-bold pt-1">{{ item.default_variant.sku }}</div>
                                                <div class="w-1/2 uppercase tracking-wide text-sm text-indigo-800 mb-2 ml-4 font-bold pt-1 text-right">{{ formatPrice(item.price) }}</div>
                                            </div>

                                            <div class="uppercase tracking-wide text-sm text-indigo-800 mb-2 ml-4 font-bold pt-1">{{ item.title.ro }}</div>

                                            <div>
                                                <button type="button" class="border text-left appearance-none cursor-pointer rounded text-sm font-bold focus:outline-none focus:ring ring-primary-200 dark:ring-gray-600 relative disabled:cursor-not-allowed inline-flex items-center justify-center shadow h-9 px-3 bg-primary-500 border-primary-500 hover:[&:not(:disabled)]:bg-primary-400 hover:[&:not(:disabled)]:border-primary-400 text-white dark:text-gray-900" @click="addToCart(item)">Adauga la oferta</button>
                                            </div>
                                        </template>

                                    </ais-hits>
                                </div>

                            </div>
                            <div class="col-3"></div>
                        </div>
                    </ais-instant-search>

                    <template #footer>
                        <div style="flex: auto">
                            <button type="button" class="bg-red-500 border text-left appearance-none cursor-pointer rounded text-sm font-bold focus:outline-none focus:ring ring-primary-200 dark:ring-gray-600 relative disabled:cursor-not-allowed inline-flex items-center justify-center shadow h-9 px-3 bg-primary-500 border-red-500 hover:[&:not(:disabled)]:bg-primary-400 hover:[&:not(:disabled)]:border-primary-400 text-white dark:text-gray-900" @click="toggle_products">Inchide</button>
                        </div>
                    </template>

                </el-drawer>

            </div>
        </template>
    </DefaultField>
</template>


<script>
import 'bootstrap/dist/css/bootstrap-grid.min.css';
import {FormField, HandlesValidationErrors} from 'laravel-nova';
import {liteClient as algoliasearch} from 'algoliasearch/lite';
import 'instantsearch.css/themes/algolia-min.css';

export default {
    mixins: [FormField, HandlesValidationErrors],

    props: ['resourceName', 'resourceId', 'field'],

    data() {
        return {
            searchClient: algoliasearch(this.field.value.algolia.app_id, this.field.value.algolia.app_search_key),
            show_products: false,
            products_template_options: [
                {value: 'column', label: 'Coloane'},
                {value: 'table', label: 'Lista'},
            ],
            prod_template: 'column',
            cart_data: {
                success: false,
                message: '',
                data: {
                    items: {},
                    total_quantity: 0,
                    sub_total: 0,
                    general_discount: 0,
                    discount: 0,
                    total: 0,
                    conditions: {}
                }
            }

        }
    },
    mounted() {
        this.cartDetails();
    },
    methods: {
        /*
         * Set the initial, internal value for the field.
         */
        setInitialValue() {
            this.value = this.field.value || '';
        },

        /**
         * Fill the given FormData object with the field's internal value.
         */
        fill(formData) {
            formData.append(this.fieldAttribute, this.value || '')
        },

        toggle_products() {
            this.show_products = !this.show_products;
        },

        addToCart(item) {
            const baseUrl = window.location.origin;
            const url = baseUrl+'/crm/offer/add/'+this.field.offer_id+'/'+item.id;
            var self = this;
            Nova.request().post(url).then(response => {
                self.cart_data = response.data;

                if (response.data.message) {
                    Nova.success(response.data.message);
                }
            });
        },
        editCartItemQty(item){

            const baseUrl = window.location.origin;
            const url = baseUrl+'/crm/offer/update/'+this.field.offer_id+'/'+item.id;

            var self = this;
            Nova.request().post(url, { qty: item.quantity, price:item.price }).then(response => {

                if (response.data.success) {
                    self.cart_data = response.data;
                    if (response.data.message) {
                        Nova.success(response.data.message);
                    }
                }
                else{
                    if (response.data.message) {
                        Nova.error(response.data.message);
                    }
                }
            });


        },
        deleteCartItem(item_id) {
            const baseUrl = window.location.origin;
            const url = baseUrl+'/crm/offer/delete/'+this.field.offer_id+'/'+item_id;
            var self = this;
            Nova.request().delete(url).then(response => {
                self.cart_data = response.data;

                if (response.data.message) {
                    Nova.error(response.data.message);
                }
            });
        },
        editOfferDiscount(){
            const baseUrl = window.location.origin;
            const url = baseUrl+'/crm/offer/edit-discount/'+this.field.offer_id;
            var self = this;
            Nova.request().post(url, { discount: this.cart_data.data.general_discount }).then(response => {
                self.cart_data = response.data;

                if (response.data.message) {
                    Nova.success(response.data.message);
                }
            });
        },
        cartDetails(){
            const baseUrl = window.location.origin;
            const url = baseUrl+'/crm/offer/details/'+this.field.offer_id;
            var self = this;
            Nova.request().get(url).then(response => {
                self.cart_data = response.data;

                if (response.data.message) {
                    Nova.success(response.data.message);
                }
            });
        },
        formatPrice(value) {
            return parseFloat(value).toFixed(2);
        }
    },
}
</script>
<style>

.el-drawer {
    width: 100% !important;
    margin: 0;
    width: 100%;
    height: 100%;
}
.el-drawer__body {
    padding: 0;
    height: 100%;
    overflow: auto;
    width: 100% !important;
    margin: 0;
    width: 100%;
    height: 100%;
}

.ais-SearchBox-input {
    padding: .5em 1.7rem;
}

.table-head{
    padding-top:1rem!important;
    padding-bottom:1rem!important;
}
.equal-height {
    display: flex;
    align-items: stretch;
}
.equal-height img {
    object-fit: cover;
    width: 100%;
    height: 100%;
}
.h-100{
    height:150px!important;
}
</style>
