<template>
    <ul v-if="state" class="m-0 list-none space-y-0.5 p-0">
        <li v-for="node in visible" :key="node.id">
            <div class="flex items-center gap-1" :style="{ paddingLeft: `${node.level * 16}px` }">
                <button
                    v-if="node.hasChildren"
                    type="button"
                    class="flex h-8 w-6 shrink-0 items-center justify-center rounded text-gray-500 dark:text-gray-400 hover:text-gray-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 dark:hover:text-gray-200"
                    :aria-expanded="node.open"
                    :aria-label="`Subcategorii ${node.title}`"
                    @click="open[node.id] = !node.open"
                >
                    <svg viewBox="0 0 20 20" fill="currentColor" class="h-4 w-4 transition-transform motion-reduce:transition-none" :class="{ 'rotate-90': node.open }" aria-hidden="true"><path d="M7.2 14.8a.75.75 0 0 1 0-1.06L10.94 10 7.2 6.26A.75.75 0 1 1 8.26 5.2l4.27 4.27a.75.75 0 0 1 0 1.06L8.26 14.8a.75.75 0 0 1-1.06 0Z" /></svg>
                </button>
                <span v-else class="flex w-6 shrink-0 justify-center text-gray-400 dark:text-gray-500" aria-hidden="true">
                    <svg v-if="node.level" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4"><path d="M5 4v7h9M11 8l3 3-3 3" /></svg>
                </span>

                <button
                    type="button"
                    class="flex min-h-8 min-w-0 flex-1 items-center justify-between gap-2 rounded px-2 py-1 text-left text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                    :class="node.selected
                        ? 'bg-primary-50 font-bold text-primary-700 dark:bg-primary-900 dark:text-primary-100'
                        : ['hover:bg-gray-100 dark:hover:bg-gray-700', node.onPath ? 'font-bold text-gray-800 dark:text-gray-100' : 'text-gray-600 dark:text-gray-300']"
                    :aria-pressed="node.selected"
                    @click="select(node)"
                >
                    <span class="min-w-0 flex-1">{{ node.title }}</span>
                    <span v-if="node.selected" class="h-2 w-2 shrink-0 rounded-full bg-green-600 dark:bg-green-400" aria-hidden="true"></span>
                    <span class="shrink-0 text-xs tabular-nums text-gray-500 dark:text-gray-400">({{ node.count }})</span>
                </button>
            </div>
        </li>
    </ul>
</template>

<script>
import { createWidgetMixin } from 'vue-instantsearch/vue3/es';
import { connectMenu } from 'instantsearch.js/es/connectors';

const MAX_LEVEL = 2;

/**
 * Category tree over the `categories_tree_ids` facet: the index holds, for each product, the ids of its category and of all
 * the categories above it, so one id filters the whole branch. The names and the hierarchy come from the platform.
 */
export default {
    mixins: [createWidgetMixin({ connector: connectMenu })],

    props: {
        // [{ id, parent_id, title }], in display order
        categories: { type: Array, required: true },
    },

    data() {
        return { open: {} };
    },

    computed: {
        widgetParams() {
            return { attribute: 'categories_tree_ids', limit: 1000 };
        },

        children() {
            const known = new Set(this.categories.map(category => category.id));

            return this.categories.reduce((map, category) => {
                const parent = known.has(category.parent_id) ? category.parent_id : 0;
                (map[parent] ||= []).push(category);

                return map;
            }, {});
        },

        facets() {
            return Object.fromEntries(this.state.items.map(item => [item.value, item]));
        },

        /** The selected category and the ones above it. */
        path() {
            const byId = new Map(this.categories.map(category => [category.id, category]));
            const ids = new Set();
            let category = byId.get(Number(this.state.items.find(item => item.isRefined)?.value));

            while (category && ! ids.has(category.id)) {
                ids.add(category.id);
                category = byId.get(category.parent_id);
            }

            return ids;
        },

        visible() {
            const rows = [];
            const walk = (parent, level) => (this.children[parent] || []).forEach(({ id, title }) => {
                const facet = this.facets[id];

                if (! facet) {
                    return;
                }

                const hasChildren = level < MAX_LEVEL && (this.children[id] || []).some(child => this.facets[child.id]);
                const open = hasChildren && !! this.open[id];

                rows.push({ id, title, level, hasChildren, open, count: facet.count, selected: facet.isRefined, onPath: this.path.has(id) });
                open && walk(id, level + 1);
            });

            walk(0, 0);

            return rows;
        },
    },

    methods: {
        select(node) {
            // Selecting a category also shows what is below it; a second click removes the filter.
            this.open[node.id] = ! node.selected || node.open;
            this.state.refine(String(node.id));
        },
    },
};
</script>
