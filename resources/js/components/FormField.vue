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
                <div class="offer-lines">
                    <table class="w-full">
                        <thead class="bg-gray-50 dark:bg-gray-800">
                        <tr class="o1-uppercase text-gray-500 o1-tracking-wide">
                            <th class="text-left table-head">Produs</th>
                            <th class="text-right table-head">Preț de&nbsp;listă</th>
                            <th class="text-right table-head">Preț vânzare</th>
                            <th class="text-right table-head">Preț client</th>
                            <th class="text-right table-head">Cant.</th>
                            <th class="text-right table-head">Discount / adaos</th>
                            <th class="text-right table-head">Total</th>
                            <th v-if="profit" class="text-right table-head">Marjă brută<small>Fără TVA</small></th>
                            <th class="table-head"><span class="sr-only">Scoate din ofertă</span></th>
                        </tr>
                        </thead>
                        <tbody class="o1-divide-y o1-divide-gray-100 dark:o1-divide-gray-700">
                        <tr v-for="cart_item in cart_data.data.items" :key="cart_item.id">
                            <td class="offer-product">
                                <div class="offer-main">
                                    <img v-if="cart_item.attributes.image" :src="cart_item.attributes.image" class="rounded" width="40" height="40" alt="" />
                                    <div>
                                        {{ cart_item.name }}
                                        <small>{{ cart_item.sku }}<template v-if="cart_item.attributes.size"> · {{ cart_item.attributes.size }}</template></small>
                                    </div>
                                </div>
                            </td>
                            <td class="text-right"><div class="offer-main">{{ amount(cart_item.attributes.price_list) }}</div></td>
                            <td class="text-right"><div class="offer-main">{{ amount(cart_item.attributes.unit_price) }}</div></td>
                            <td class="text-right">
                                <input type="number" step="0.01" :aria-label="`Preț client, ${cart_item.sku}`" class="offer-price form-control form-input form-control-bordered" v-model="cart_item.price" @change="editCartItemQty(cart_item)">
                                <small>Preț minim: {{ amount(cart_item.attributes.agent_price) }}</small>
                            </td>
                            <td class="text-right">
                                <input type="number" :aria-label="`Cantitate, ${cart_item.sku}`" class="offer-quantity form-control form-input form-control-bordered" v-model="cart_item.quantity" @change="editCartItemQty(cart_item)">
                                <small>Stoc: {{ cart_item.stock }}</small>
                            </td>
                            <td class="text-right"><div class="offer-main">{{ lineDiscount(cart_item) }}</div></td>
                            <td class="text-right"><div class="offer-main font-bold">{{ amount(cart_item.total) }}</div></td>
                            <td v-if="profit" class="text-right" data-line-margin>
                                <template v-if="profit.lines[cart_item.id]">
                                    <div class="offer-main" :class="profitColor(profit.lines[cart_item.id].profit)">{{ amount(profit.lines[cart_item.id].profit) }} ({{ percent(profit.lines[cart_item.id].margin) }})<help-tip label="Marjă brută" :text="marginHelp(profit.lines[cart_item.id], cart_item.quantity)" /></div>
                                    <small>Preț achiziție: {{ amount(profit.lines[cart_item.id].purchase) }}<help-tip label="Preț achiziție" :text="purchaseHelp" /></small>
                                </template>
                                <template v-else>
                                    <div class="offer-main">–</div>
                                    <small>Fără preț achiziție</small>
                                </template>
                            </td>
                            <td class="text-right">
                                <div class="offer-main text-gray-400">
                                    <button type="button" class="toolbar-button hover:o1-text-primary-500 o1-px-2 disabled:o1-opacity-50 disabled:o1-pointer-events-none" :aria-label="`Scoate din ofertă ${cart_item.name}, ${cart_item.sku}`" @click="deleteCartItem(cart_item.id)">
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                                             stroke="currentColor" width="24" height="24" class="inline-block"
                                             aria-hidden="true">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                                        </svg>
                                    </button>
                                </div>
                            </td>
                        </tr>
                        </tbody>
                    </table>

                    <table v-show="cart_data.data.total_quantity > 0" class="offer-totals">
                        <tbody>
                        <tr>
                            <th>Subtotal</th>
                            <td>{{ price(cart_data.data.sub_total) }}</td>
                        </tr>
                        <tr v-if="productsDiscount(cart_data.data.items)">
                            <th>Discount pe produse</th>
                            <td>{{ price(-productsDiscount(cart_data.data.items)) }}</td>
                        </tr>
                        <tr>
                            <th>Discount suplimentar</th>
                            <td><input type="number" min="0" step="0.01" aria-label="Discount suplimentar, în lei" class="offer-price form-control form-input form-control-bordered" v-model="cart_data.data.general_discount" @change="editOfferDiscount()"></td>
                        </tr>
                        <tr class="offer-total">
                            <th>Total ofertă<small>Cu TVA</small></th>
                            <td>{{ price(cart_data.data.total) }}</td>
                        </tr>
                        <offer-margin v-if="profit" :profit="profit" />
                        </tbody>
                    </table>
                </div>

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
import HelpTip from './HelpTip';
import OfferMargin from './OfferMargin';
import ProductPicker from './ProductPicker';
import {amount, lineDiscount, marginHelp, percent, price, productsDiscount, profitColor, purchaseHelp} from '../format';

export default {
    components: {HelpTip, OfferMargin, ProductPicker},

    mixins: [FormField, HandlesValidationErrors],

    props: ['resourceName', 'resourceId', 'field'],

    data() {
        return {
            purchaseHelp,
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
        amount, lineDiscount, marginHelp, percent, price, productsDiscount, profitColor,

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
    },
}
</script>
<style>
.table-head{
    padding-top:1rem!important;
    padding-bottom:1rem!important;
}
</style>
