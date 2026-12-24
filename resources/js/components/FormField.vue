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
                            <div v-if="cart_item.attributes.size"><small>Variantă: {{ cart_item.attributes.size }}</small></div>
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
                            <div v-if="profit?.lines[cart_item.id]" data-line-margin>
                                <div><small>Achiziție: {{ formatPrice(profit.lines[cart_item.id].purchase) }} fără TVA</small></div>
                                <div><small>Marjă brută: <b :class="{'text-red-500': profit.lines[cart_item.id].profit < 0}">{{ percent(profit.lines[cart_item.id].margin) }}</b></small></div>
                            </div>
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
                    <tr v-if="profit && cart_data.data.total_quantity>0" data-profit>
                        <th colspan="6"></th>
                        <th class="text-left o1-px-2 o1-whitespace-nowrap o1-uppercase text-gray-500 o1-tracking-wide o1-py-2" title="Vânzarea fără TVA, după discount, minus prețul de achiziție. Informație internă: nu apare în documentul ofertei.">PROFIT BRUT</th>
                        <th colspan="3" class="text-left px-2 py-2">
                            <span v-if="profit.profit !== null" :class="{'text-red-500': profit.profit < 0}">{{ formatPrice(profit.profit) }} ({{ percent(profit.margin) }})</span>
                            <div v-if="profit.missing"><small class="font-normal">{{ profit.profit === null ? 'Lipsesc prețurile de achiziție' : missingCosts(profit.missing) }}</small></div>
                        </th>
                    </tr>
                    </thead>
                </table>

                <product-picker
                    v-if="picker_opened"
                    :show="show_products"
                    :busy="busy"
                    :algolia="field.value.algolia"
                    :categories="field.value.categories"
                    :cart="cart_data.data"
                    @add="addToCart"
                    @remove="deleteCartItem"
                    @close="toggle_products"
                />

            </div>
        </template>
    </DefaultField>
</template>


<script>
import {FormField, HandlesValidationErrors} from 'laravel-nova';
import ProductPicker from './ProductPicker';
import {missingCosts, percent} from '../format';

export default {
    components: {ProductPicker},

    mixins: [FormField, HandlesValidationErrors],

    props: ['resourceName', 'resourceId', 'field'],

    data() {
        return {
            show_products: false,
            picker_opened: false,
            busy: false,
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
    computed: {
        /** Only for users with the right to see the purchase price. */
        profit() {
            return this.cart_data.data.profit;
        },
    },
    methods: {
        missingCosts, percent,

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
            this.picker_opened = true;
            this.show_products = !this.show_products;
        },

        /**
         * A refusal (for example a product without a price) comes back without the offer's data: the offer on screen stays as it is.
         */
        send(method, action, data) {
            this.busy = true;

            return Nova.request()({method, url: `/crm/offer/${action}`, data}).then(({data: response}) => {
                if (response.success) {
                    this.cart_data = response;
                }
                // Nothing was changed on load; in the product window the offer column itself shows the change; a message would cover the total.
                if (response.message && ! response.success) {
                    Nova.error(response.message);
                } else if (response.message && method !== 'get' && ! this.show_products) {
                    Nova.success(response.message);
                }
            }).catch(() => Nova.error('Oferta nu a putut fi actualizată. Încearcă din nou.')).finally(() => this.busy = false);
        },

        addToCart(item, variant) {
            this.send('post', `add/${this.field.offer_id}/${item.id}`, variant && {product_item_id: variant.id});
        },
        editCartItemQty(item) {
            this.send('post', `update/${this.field.offer_id}/${item.id}`, {qty: item.quantity, price: item.price});
        },
        deleteCartItem(item_id) {
            this.send('delete', `delete/${this.field.offer_id}/${item_id}`);
        },
        editOfferDiscount() {
            this.send('post', `edit-discount/${this.field.offer_id}`, {discount: this.cart_data.data.general_discount});
        },
        cartDetails() {
            this.send('get', `details/${this.field.offer_id}`);
        },
        formatPrice(value) {
            return parseFloat(value).toFixed(2);
        }
    },
}
</script>
<style>
.table-head{
    padding-top:1rem!important;
    padding-bottom:1rem!important;
}
</style>
