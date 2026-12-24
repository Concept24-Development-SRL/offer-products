<template>
    <section aria-labelledby="offer-preview-title" class="overflow-y-auto bg-white dark:bg-gray-900">
        <div class="sticky top-0 z-10 border-0 border-b border-solid border-gray-200 bg-white px-6 py-3 dark:border-gray-700 dark:bg-gray-900">
            <button ref="back" type="button" class="flex min-h-9 items-center gap-2 rounded text-sm font-semibold text-primary-600 hover:text-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 dark:text-primary-400" @click="$emit('close')">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
                Înapoi la produse
            </button>
        </div>

        <div class="mx-auto max-w-6xl p-6">
            <div class="grid gap-8 md:grid-cols-2 md:grid-rows-[auto_minmax(0,1fr)]">
                <div role="group" aria-label="Galeria foto">
                    <!-- White behind the photo in dark mode too: product photos have a white background. -->
                    <div class="relative h-80 overflow-hidden rounded-xl border border-solid border-gray-200 bg-white dark:border-gray-700 xl:h-96" @keydown.left.prevent="show(selected - 1)" @keydown.right.prevent="show(selected + 1)">
                        <template v-if="details?.gallery.length">
                            <!-- The browser's own scrolling: swipe on touch and trackpad, arrows and thumbnails for the rest. -->
                            <div ref="track" class="flex h-full snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] motion-safe:scroll-smooth" @scroll.passive="scrolled">
                                <div v-for="(picture, i) in details.gallery" :key="picture.full" class="h-full w-full shrink-0 snap-center p-4">
                                    <!-- The small version stays behind until the large one arrives. -->
                                    <img :src="picture.large" :alt="`${title(item)}, poza ${i + 1} din ${details.gallery.length}`" :loading="i ? 'lazy' : 'eager'" class="h-full w-full bg-contain bg-center bg-no-repeat object-contain" :style="{ backgroundImage: `url(${JSON.stringify(picture.small)})` }" data-photo>
                                </div>
                            </div>
                            <template v-if="details.gallery.length > 1">
                                <button type="button" class="absolute left-3 top-1/2 -mt-[22px] flex h-11 w-11 items-center justify-center rounded-full border border-solid border-gray-200 bg-white text-gray-700 shadow transition-colors hover:border-primary-500 hover:text-primary-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500" aria-label="Poza anterioară" @click="show(selected - 1)">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
                                </button>
                                <button type="button" class="absolute right-3 top-1/2 -mt-[22px] flex h-11 w-11 items-center justify-center rounded-full border border-solid border-gray-200 bg-white text-gray-700 shadow transition-colors hover:border-primary-500 hover:text-primary-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500" aria-label="Poza următoare" @click="show(selected + 1)">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
                                </button>
                            </template>
                        </template>
                        <img v-else :src="image(item)" alt="" class="h-full w-full object-contain p-4">
                    </div>
                    <ul v-if="details?.gallery.length > 1" class="m-0 mt-3 flex list-none flex-wrap gap-2 p-0" aria-label="Pozele produsului">
                        <li v-for="(picture, i) in details.gallery" :key="picture.full">
                            <button type="button" class="flex h-16 w-16 items-center justify-center rounded-md border-2 border-solid bg-white p-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500" :class="i === selected ? 'border-primary-500' : 'border-gray-200 hover:border-gray-400'" :aria-label="`Poza ${i + 1}`" :aria-current="i === selected || null" @click="show(i)">
                                <img :src="picture.small" alt="" loading="lazy" class="max-h-full max-w-full object-contain">
                            </button>
                        </li>
                    </ul>
                </div>

                <div class="min-w-0 md:row-span-2">
                    <div class="flex items-center gap-3">
                        <span v-if="item.brand" class="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">{{ item.brand }}</span>
                        <status-badge :info="info" />
                    </div>
                    <h3 id="offer-preview-title" class="mt-1 text-xl font-semibold leading-snug text-gray-800 dark:text-gray-100">{{ title(item) }}</h3>
                    <p v-if="details?.subtitle" class="mt-1 text-sm">{{ details.subtitle }}</p>
                    <dl class="m-0 mt-3 grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1 text-sm">
                        <template v-if="item.productID">
                            <dt class="text-gray-500 dark:text-gray-400">Cod produs</dt>
                            <dd class="m-0 break-words font-semibold text-gray-700 dark:text-gray-200">{{ item.productID }}</dd>
                        </template>
                        <dt class="text-gray-500 dark:text-gray-400">SKU</dt>
                        <dd class="m-0 break-words font-semibold text-gray-700 dark:text-gray-200">{{ item.default_variant?.sku }}</dd>
                    </dl>

                    <div class="mt-4 flex items-center justify-between gap-4">
                        <div>
                            <div class="flex flex-wrap items-baseline gap-x-3 tabular-nums">
                                <span class="whitespace-nowrap text-2xl font-bold text-gray-800 dark:text-gray-100"><small v-if="productPrice(item).from" class="text-xs font-normal">de la </small>{{ price(productPrice(item).value) }}</span>
                                <s v-if="item.price_old > item.price && ! productPrice(item).from" class="whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{{ price(item.price_old) }}</s>
                            </div>
                            <span class="mt-1 flex items-center gap-2 text-sm tabular-nums" :class="stockColor(item.in_stock)">
                                <span class="h-2 w-2 shrink-0 rounded-full bg-current" aria-hidden="true"></span>{{ stock(item.in_stock, item.stock, item.variants?.[0]?.um, manyVariants) }}
                            </span>
                        </div>
                        <add-button v-if="! manyVariants" :busy="busy" :quantity="quantities[`${item.id}|${item.default_variant?.sku}`]" :label="`${title(item)}, SKU ${item.default_variant?.sku}`" @click="$emit('add', item)" />
                    </div>
                    <sku-info v-if="! manyVariants" class="mt-3" :sku="info?.items[item.default_variant?.id]" />
                    <variant-list v-else class="mt-4" :info="info" :item="item" :quantities="quantities" :busy="busy" @add="(...line) => $emit('add', ...line)" />

                    <div v-if="details?.documents.length" class="mt-6">
                        <h4 :class="heading">Documente tehnice</h4>
                        <ul class="m-0 mt-2 list-none divide-x-0 divide-y divide-solid divide-gray-200 p-0 dark:divide-gray-700" aria-label="Documente tehnice">
                            <li v-for="file in details.documents" :key="file.url">
                                <a :href="file.url" target="_blank" rel="noopener" class="flex min-h-11 items-center gap-3 rounded py-2 text-sm font-semibold text-primary-600 hover:text-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 dark:text-primary-400">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="h-6 w-6 shrink-0" aria-hidden="true"><path d="M14 3H7a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V7z" /><path d="M14 3v4h4M9 12h6M9 15h6M9 18h3" /></svg>
                                    <span class="min-w-0 flex-1 break-words">{{ file.title }}</span>
                                    <span class="shrink-0 text-xs font-normal text-gray-500 dark:text-gray-400">{{ file.meta }}</span>
                                </a>
                            </li>
                        </ul>
                    </div>

                    <p v-if="failed" class="mt-6 rounded-lg bg-gray-50 p-6 text-center text-sm dark:bg-gray-800" role="alert">
                        Detaliile produsului nu s-au putut încărca.
                        <button type="button" class="ml-1 rounded font-semibold text-primary-600 hover:text-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 dark:text-primary-400" @click="load">Încearcă din nou</button>
                    </p>
                    <div v-else-if="! details" class="mt-6 space-y-3 motion-safe:animate-pulse" role="status" aria-label="Se încarcă detaliile produsului">
                        <div v-for="width in ['w-1/4', 'w-full', 'w-full', 'w-2/3']" :key="width" class="h-5 rounded bg-gray-100 dark:bg-gray-800" :class="width"></div>
                    </div>
                    <div v-else-if="specs.length" class="mt-6" data-specs>
                        <h4 :class="heading">Caracteristici tehnice</h4>
                        <div v-for="group in specs" :key="group.name" class="mt-3">
                            <h5 v-if="group.name && specs.length > 1" class="mb-1 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">{{ group.name }}</h5>
                            <dl class="m-0 text-sm">
                                <div v-for="row in group.rows" :key="row.name" class="grid grid-cols-2 gap-4 border-0 border-b border-solid border-gray-200 py-2 dark:border-gray-700">
                                    <dt class="text-gray-500 dark:text-gray-400">{{ row.name }}</dt>
                                    <dd class="m-0 break-words font-semibold text-gray-700 dark:text-gray-200">{{ row.value }}</dd>
                                </div>
                            </dl>
                        </div>
                    </div>
                    <p v-else-if="! details.description" class="mt-6 rounded-lg bg-gray-50 p-6 text-center text-sm dark:bg-gray-800">Produsul nu are descriere și caracteristici tehnice completate.</p>
                </div>

                <div v-if="details?.description" class="min-w-0 md:col-start-1" data-description>
                    <h4 :class="heading">Descriere</h4>
                    <!-- Cleaned on the server: no scripts, styles or classes. -->
                    <div class="mt-3 text-sm leading-relaxed [&_a]:text-primary-600 [&_a]:underline [&_h1]:text-lg [&_h1]:font-semibold [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:font-semibold [&_img]:h-auto [&_img]:max-w-full [&_li]:mb-1 [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:mb-3 [&_table]:block [&_table]:max-w-full [&_table]:overflow-x-auto [&_td]:p-2 [&_td]:align-top [&_th]:p-2 [&_th]:text-left [&_ul]:mb-3 [&_ul]:list-disc [&_ul]:pl-6 dark:[&_a]:text-primary-400" v-html="details.description"></div>
                </div>
            </div>
        </div>
    </section>
</template>

<script>
import AddButton from './AddButton';
import SkuInfo from './SkuInfo';
import StatusBadge from './StatusBadge';
import VariantList from './VariantList';
import { image, local, price, productPrice, stock, stockColor, title } from '../format';

export default {
    components: { AddButton, SkuInfo, StatusBadge, VariantList },

    props: { item: { type: Object, required: true }, quantities: { type: Object, required: true }, info: Object, busy: Boolean },

    emits: ['add', 'close'],

    data() {
        return { details: null, failed: false, selected: 0, heading: 'text-base font-bold text-gray-800 dark:text-gray-100' };
    },

    computed: {
        manyVariants() {
            return this.item.variants?.length > 1;
        },

        specs() {
            return this.details.specs
                .map(group => ({
                    name: local(group.name),
                    rows: (group.attributes || [])
                        .map(({ name, value }) => ({ name: local(name), value: [].concat(local(value)).filter(Boolean).join(', ') }))
                        .filter(row => row.name && row.value),
                }))
                .filter(group => group.rows.length);
        },
    },

    mounted() {
        this.$refs.back.focus();
        this.load();
    },

    methods: {
        image, local, price, productPrice, stock, stockColor, title,

        load() {
            this.failed = false;
            Nova.request().get(`/crm/offer/product/${this.item.id}`)
                .then(({ data }) => this.details = data)
                .catch(() => this.failed = true);
        },

        /** After the last photo comes the first one. */
        show(index) {
            const { track } = this.$refs;

            if (track) {
                this.selected = (index + this.details.gallery.length) % this.details.gallery.length;
                track.scrollLeft = this.selected * track.clientWidth;
            }
        },

        /** After a swipe; waits for the end of the scrolling, so the photos passed on the way are not marked. */
        scrolled({ currentTarget: track }) {
            clearTimeout(this.settled);
            this.settled = setTimeout(() => this.selected = Math.round(track.scrollLeft / track.clientWidth) || 0, 120);
        },
    },
};
</script>
