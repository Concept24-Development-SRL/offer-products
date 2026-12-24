<template>
    <div class="offer-lines">
        <table class="w-full">
            <thead class="bg-gray-50 dark:bg-gray-800">
            <tr class="o1-uppercase text-gray-500 o1-tracking-wide">
                <th class="text-left table-head">Produs</th>
                <th class="text-right table-head">Preț de&nbsp;listă</th>
                <th class="text-right table-head">Preț vânzare</th>
                <th class="text-right table-head">Preț client</th>
                <th class="text-right table-head">Cant.</th>
                <th class="text-right table-head">Discount / majorare</th>
                <th class="text-right table-head">Total</th>
            </tr>
            </thead>
            <tbody class="o1-divide-y o1-divide-gray-100 dark:o1-divide-gray-700">
            <tr v-for="cart_item in field.value.items" :key="cart_item.id">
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
                <td class="text-right"><div class="offer-main">{{ amount(cart_item.price) }}</div></td>
                <td class="text-right"><div class="offer-main">{{ cart_item.quantity }}</div></td>
                <td class="text-right"><div class="offer-main">{{ lineDiscount(cart_item) }}</div></td>
                <td class="text-right"><div class="offer-main font-bold">{{ amount(cart_item.total) }}</div></td>
            </tr>
            </tbody>
        </table>

        <table v-if="field.value.total_quantity > 0" class="offer-totals">
            <tbody>
            <tr v-if="field.value.discount_value > 0">
                <th>Subtotal</th>
                <td>{{ price(field.value.subtotal_value) }}</td>
            </tr>
            <tr v-if="productsDiscount(field.value.items)">
                <th>Discount pe produse</th>
                <td>{{ price(-productsDiscount(field.value.items)) }}</td>
            </tr>
            <tr v-if="extraDiscount > 0">
                <th>Discount suplimentar</th>
                <td>{{ price(-extraDiscount) }}</td>
            </tr>
            <tr class="offer-total">
                <th>Total ofertă<small>Cu TVA</small></th>
                <td>{{ price(field.value.total_value) }}</td>
            </tr>
            <offer-margin v-if="field.value.profit" :profit="field.value.profit" />
            </tbody>
        </table>
    </div>
</template>

<script>
import OfferMargin from './OfferMargin';
import { amount, lineDiscount, price, productsDiscount } from '../format';

export default {
    components: { OfferMargin },
    props: ['index', 'resource', 'resourceName', 'resourceId', 'field'],
    computed: {
        /** The saved discount holds both: what is not on the products is the extra one. */
        extraDiscount() {
            return Math.round((this.field.value.discount_value - productsDiscount(this.field.value.items)) * 100) / 100;
        },
    },
    methods: { amount, lineDiscount, price, productsDiscount },
}
</script>
