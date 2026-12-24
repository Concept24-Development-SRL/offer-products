<template>
    <tr data-profit>
        <th>Marjă brută<help-tip v-if="profit.profit !== null" label="Marjă brută" :text="offerMarginHelp(profit)" /><small>Fără TVA</small></th>
        <td>
            <span v-if="profit.profit !== null" :class="profitColor(profit.profit)">{{ price(profit.profit) }} ({{ percent(profit.margin) }})</span>
            <small v-if="profit.missing">{{ profit.profit === null ? 'Lipsesc prețurile de achiziție' : missingCosts(profit.missing) }}</small>
        </td>
    </tr>
</template>

<script>
import HelpTip from './HelpTip';
import { missingCosts, offerMarginHelp, percent, price, profitColor } from '../format';

/** The last row of the offer's totals, on the form and on the offer page. */
export default {
    components: { HelpTip },
    props: { profit: { type: Object, required: true } },
    methods: { missingCosts, offerMarginHelp, percent, price, profitColor },
};
</script>
