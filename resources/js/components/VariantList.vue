<template>
    <ul class="m-0 list-none divide-x-0 divide-y divide-solid divide-gray-200 rounded-md bg-gray-50 p-0 px-3 text-xs dark:divide-gray-700 dark:bg-gray-900" :aria-label="`Variantele produsului ${title(item)}`">
        <li v-for="variant in item.variants" :key="variant.id" class="py-2">
            <div class="flex justify-between gap-2">
                <div class="min-w-0 space-y-0.5">
                    <p class="break-words font-semibold text-gray-700 dark:text-gray-200">{{ variant.sku }} <span v-if="variant.sku === item.default_variant?.sku" class="font-normal text-gray-500 dark:text-gray-400">(implicit)</span></p>
                    <p v-if="local(variant.name)" class="text-gray-500 dark:text-gray-400">{{ local(variant.name) }}</p>
                    <p class="tabular-nums" :class="stockColor(variant.in_stock)">{{ stock(variant.in_stock, variant.qty, variant.um) }}</p>
                </div>
                <div class="flex shrink-0 flex-col items-end justify-between gap-1">
                    <span class="whitespace-nowrap font-bold tabular-nums text-gray-800 dark:text-gray-100">{{ price(variant.price_selling?.price) }}</span>
                    <add-button small :busy="busy" :quantity="quantities[`${item.id}|${variant.sku}`]" :label="`${title(item)}, SKU ${variant.sku}`" @click="$emit('add', item, variant)" />
                </div>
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
