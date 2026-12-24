<template>
    <ul class="m-0 list-none divide-x-0 divide-y divide-solid divide-gray-200 rounded-md bg-gray-50 p-0 px-3 text-xs dark:divide-gray-700 dark:bg-gray-900" :aria-label="`Variantele produsului ${title(item)}`">
        <li v-for="variant in item.variants" :key="variant.id" class="py-2">
            <div class="flex items-baseline justify-between gap-2">
                <p class="min-w-0 break-words font-semibold text-gray-700 dark:text-gray-200">{{ variant.sku }} <span v-if="variant.sku === item.default_variant?.sku" class="font-normal text-gray-500 dark:text-gray-400">(implicit)</span></p>
                <span class="shrink-0 whitespace-nowrap font-bold tabular-nums text-gray-800 dark:text-gray-100">{{ price(variant.price_selling?.price) }}</span>
            </div>
            <div class="mt-0.5 flex items-start justify-between gap-4">
                <div class="min-w-0 space-y-0.5">
                    <p v-if="local(variant.name)" class="text-gray-500 dark:text-gray-400">{{ local(variant.name) }}</p>
                    <p class="tabular-nums" :class="stockColor(variant.in_stock)" data-stock>{{ stock(variant.in_stock, variant.qty, variant.um) }}</p>
                </div>
                <add-button small quantity-left :busy="busy" :quantity="quantities[`${item.id}|${variant.sku}`]" :label="`${title(item)}, SKU ${variant.sku}`" @click="$emit('add', item, variant)" />
            </div>
            <sku-info class="mt-1" :sku="info?.items[variant.id]" />
        </li>
    </ul>
</template>

<script>
import AddButton from './AddButton';
import SkuInfo from './SkuInfo';
import { local, price, stock, stockColor, title } from '../format';

export default {
    components: { AddButton, SkuInfo },
    props: { item: { type: Object, required: true }, quantities: { type: Object, required: true }, info: Object, busy: Boolean },
    emits: ['add'],
    methods: { local, price, stock, stockColor, title },
};
</script>
