<template>
    <span v-if="info" class="flex shrink-0 gap-1 text-xs font-semibold" data-status>
        <span class="rounded-full px-2 py-0.5" :class="info.is_public ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-100' : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100'">{{ info.is_public ? 'Public' : 'Draft' }}</span>
        <span v-if="! info.is_active" class="rounded-full bg-red-100 px-2 py-0.5 text-red-700 dark:bg-red-900 dark:text-red-100">Inactiv</span>
    </span>
</template>

<script>
/** The state of the product page, as set in the CMS. */
export default {
    props: { info: Object },
};
</script>
