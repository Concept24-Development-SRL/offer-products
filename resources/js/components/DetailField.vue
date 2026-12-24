<template>
    <div>
        <table class="w-full divide-y divide-gray-100 dark:divide-gray-900">
            <thead class="bg-gray-50 dark:bg-gray-800">
            <tr>
                <th class="text-left o1-uppercase o1-pl-5  text-gray-500 o1-tracking-wide table-head"></th>
                <th class="text-left o1-uppercase o1-pl-5  text-gray-500 o1-tracking-wide table-head">Cod</th>
                <th class="text-left  o1-px-2 o1-whitespace-nowrap o1-uppercase text-gray-500 o1-tracking-wide table-head">
                    <span class="o1-py-2">Denumire</span>
                </th>
                <th class="text-right o1-px-2 o1-whitespace-nowrap o1-uppercase text-gray-500 o1-tracking-wide table-head">
                    <span>Pret de lista <br>P1</span>
                </th>
                <th class="text-right o1-px-2 o1-whitespace-nowrap o1-uppercase text-gray-500 o1-tracking-wide table-head">
                    <span>Pret vanzare <br>P2</span>
                </th>
                <th class="text-right o1-whitespace-nowrap o1-uppercase text-gray-500 o1-tracking-wide table-head">
                    <span>Pret client <br>P3</span>
                </th>
                <th class="text-center o1-whitespace-nowrap o1-uppercase text-gray-500 o1-tracking-wide table-head">
                    <span>Cant.</span>
                </th>
                <th class="text-right o1-whitespace-nowrap o1-uppercase text-gray-500 o1-tracking-wide table-head">
                    <span>Discount / Adaos <br>(P2-P3) * Cant.</span>
                </th>
                <th class="text-right o1-whitespace-nowrap o1-uppercase text-gray-500 o1-tracking-wide table-head">
                    <span>Total</span>
                </th>
                <th></th>
            </tr>
            </thead>
            <tbody class="o1-divide-y o1-divide-gray-100 dark:o1-divide-gray-700">
            <tr class="group" v-for="cart_item in field.value.items">
                <td class="text-center">
                    <img :src="cart_item.attributes.image" class="img-responsive rounded cursor-pointer" width="50" />
                </td>
                <td class="text-left uppercase o1-py-2 o1-border-t border-gray-100 dark:border-gray-700 o1-px-2 o1-cursor-pointer td-fit o1-pl-5 o1-pr-5 dark:bg-gray-800 group-hover:bg-gray-50 dark:group-hover:bg-gray-900">
                    {{ cart_item.sku }}
                </td>
                <td class="o1-px-2 o1-py-2 o1-whitespace-nowrap o1-cursor-pointer dark:bg-gray-800 group-hover:bg-gray-50 dark:group-hover:bg-gray-900">
                    {{ cart_item.name }}
                </td>
                <td class="text-right o1-px-2 o1-py-2 o1-whitespace-nowrap o1-cursor-pointer dark:bg-gray-800 group-hover:bg-gray-50 dark:group-hover:bg-gray-900">
                    {{ formatPrice(cart_item.attributes.price_list) }}
                </td>
                <td class="text-right o1-px-2 o1-py-2 o1-whitespace-nowrap o1-cursor-pointer dark:bg-gray-800 group-hover:bg-gray-50 dark:group-hover:bg-gray-900">
                    {{ formatPrice(cart_item.attributes.unit_price) }}
                </td>
                <td class="text-right o1-px-2 o1-py-2 o1-whitespace-nowrap o1-cursor-pointer dark:bg-gray-800 group-hover:bg-gray-50 dark:group-hover:bg-gray-900">
                    {{ formatPrice(cart_item.price) }}
                </td>
                <td class="text-center o1-px-2 o1-py-2 o1-whitespace-nowrap o1-cursor-pointer dark:bg-gray-800 group-hover:bg-gray-50 dark:group-hover:bg-gray-900">
                    {{ cart_item.quantity }}
                </td>
                <td class="text-right o1-px-2 o1-py-2 o1-whitespace-nowrap o1-cursor-pointer dark:bg-gray-800 group-hover:bg-gray-50 dark:group-hover:bg-gray-900">
                    {{ formatPrice(cart_item.discount !== 0 ? cart_item.discount * (-1) : cart_item.discount) }}
                </td>
                <td class="text-right o1-px-2 o1-py-2 o1-whitespace-nowrap o1-cursor-pointer dark:bg-gray-800 group-hover:bg-gray-50 dark:group-hover:bg-gray-900 text-xs">
                    {{ formatPrice(cart_item.total) }}
                </td>
                <td></td>
            </tr>
            </tbody>

            <thead class="bg-gray-50 dark:bg-gray-800">
            <tr v-show="field.value.discount!=0 && field.value.total_quantity>0">
                <th colspan="6"></th>
                <th class="text-right o1-px-2 o1-whitespace-nowrap o1-uppercase text-gray-500 o1-tracking-wide o1-py-2">
                    SUBTOTAL
                </th>
                <th class="text-right uppercase tracking-wide px-2 py-2">
                    {{ formatPrice(field.value.subtotal_value) }}
                </th>
                <th></th>
            </tr>
            <tr v-show="field.value.discount_value !=0 && field.value.total_quantity>0 && typeof field.value.discount_value !== 'undefined'">
                <th colspan="6"></th>
                <th class="text-right o1-px-2 o1-whitespace-nowrap o1-uppercase text-gray-500 o1-tracking-wide o1-py-2">
                    <span v-if="field.value.discount_value>0" class="text-danger">DISCOUNT OFERTA</span>
                    <span v-else-if="field.value.discount_value!=0" class="text-success">ADAOS OFERTA</span>
                </th>
                <th class="text-right uppercase tracking-wide px-2 py-2"
                    :class="(field.value.discount_value>0)?'text-danger':'text-success'">
                    <span v-show="field.value.discount_value!=0">{{ formatPrice(field.value.discount_value * (-1)) }}</span>
                </th>
                <th></th>
            </tr>
            <tr>
                <th colspan="6"></th>
                <th class="text-right o1-px-2 o1-whitespace-nowrap o1-uppercase text-gray-500 o1-tracking-wide o1-py-2">
                    TOTAL OFERTA
                </th>
                <th class="text-right uppercase tracking-wide px-2 py-2 text-xl">
                    {{ formatPrice(field.value.total_value) }}
                </th>
                <th></th>
            </tr>
            <tr v-if="field.value.profit && field.value.total_quantity>0" data-profit>
                <th colspan="6"></th>
                <th class="text-right o1-px-2 o1-whitespace-nowrap o1-uppercase text-gray-500 o1-tracking-wide o1-py-2" title="Vânzarea fără TVA, după discount, minus prețul de achiziție. Informație internă: nu apare în documentul ofertei.">
                    PROFIT BRUT
                </th>
                <th class="text-right px-2 py-2">
                    <span v-if="field.value.profit.profit !== null" :class="{'text-red-500': field.value.profit.profit < 0}">{{ formatPrice(field.value.profit.profit) }} ({{ percent(field.value.profit.margin) }})</span>
                    <div v-if="field.value.profit.missing"><small class="font-normal">{{ field.value.profit.profit === null ? 'Lipsesc prețurile de achiziție' : missingCosts(field.value.profit.missing) }}</small></div>
                </th>
                <th></th>
            </tr>
            </thead>
        </table>
    </div>
</template>

<script>
import { missingCosts, percent } from '../format';

export default {
    props: ['index', 'resource', 'resourceName', 'resourceId', 'field'],
    methods: {
        missingCosts, percent,

        formatPrice(value) {
            return new Intl.NumberFormat('en-US', { style: 'decimal', minimumFractionDigits: 2 }).format(value);
        }
    }
}
</script>
