<template>
    <div v-if="sku?.blocked || sku?.purchase" class="space-y-0.5 text-xs tabular-nums" data-sku-info>
        <p v-if="sku.blocked" class="flex items-center gap-1 font-semibold text-gray-700 dark:text-gray-200" title="Stocul nu se modifică la import sau la comandă și nu limitează vânzarea">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-3.5 w-3.5 shrink-0" aria-hidden="true"><path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" /></svg>
            Stoc blocat
        </p>
        <template v-if="sku.purchase">
            <p class="text-gray-500 dark:text-gray-400">Preț achiziție: <span class="whitespace-nowrap font-semibold text-gray-700 dark:text-gray-200">{{ price(sku.purchase) }}</span> <span class="whitespace-nowrap">fără TVA<help-tip label="Preț achiziție" :text="purchaseHelp" /></span></p>
            <p class="text-gray-500 dark:text-gray-400">Marjă brută: <span class="whitespace-nowrap font-semibold" :class="profitColor(sku.profit)">{{ price(sku.profit) }} ({{ percent(sku.margin) }})<help-tip label="Marjă brută" :text="marginHelp(sku)" /></span></p>
        </template>
    </div>
</template>

<script>
import HelpTip from './HelpTip';
import { marginHelp, percent, price, profitColor, purchaseHelp } from '../format';

/** Internal data of a SKU: purchase price and margin come only for users with the right to see them. */
export default {
    components: { HelpTip },
    props: { sku: Object },
    data: () => ({ purchaseHelp }),
    methods: { marginHelp, percent, price, profitColor },
};
</script>
