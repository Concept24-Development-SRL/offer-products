<template>
    <button
        type="button"
        class="relative flex shrink-0 items-center justify-center rounded-md bg-primary-600 text-white transition-colors hover:bg-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 disabled:cursor-wait dark:bg-primary-500 dark:text-gray-900 dark:hover:bg-primary-400"
        :class="small ? 'h-9 w-9' : 'h-11 w-11'"
        :disabled="busy"
        :title="quantity ? `În ofertă: ${quantity}. Mai adaugă unul` : 'Adaugă la ofertă'"
        :aria-label="`Adaugă la ofertă ${label}`"
    >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" class="h-5 w-5" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
        <span v-if="quantity" class="absolute flex h-5 min-w-5 items-center justify-center rounded-full border border-solid border-white bg-gray-800 px-1 text-xs font-bold tabular-nums text-white dark:border-gray-800 dark:bg-gray-100 dark:text-gray-900" :class="quantityLeft ? '-left-3 top-2' : '-right-2 -top-2'" data-quantity>{{ quantity }}</span>
    </button>
</template>

<script>
export default {
    props: { busy: Boolean, small: Boolean, quantityLeft: Boolean, quantity: [Number, String], label: { type: String, required: true } },
};
</script>
