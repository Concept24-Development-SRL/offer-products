<template>
    <button type="button" class="offer-help-button" v-tooltip="{ content: text, triggers: ['hover', 'focus', 'click'], popperClass: 'offer-help' }" :aria-label="`${label}: ${text}`">
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10" cy="10" r="7.25" /><path d="M8.1 7.9a1.95 1.95 0 1 1 2.7 1.8c-.5.2-.8.6-.8 1.1v.3M10 13.6v.01" /></svg>
    </button>
</template>

<script>
/** The explanation of a figure: on hover, on focus and on tap. */
export default {
    props: { label: { type: String, required: true }, text: { type: String, required: true } },
};
</script>
