<template>
    <Teleport to="body">
        <div
            v-show="show"
            ref="dialog"
            class="offer-picker"
            role="dialog"
            aria-modal="true"
            aria-labelledby="offer-picker-title"
        >
            <ais-instant-search
                :search-client="searchClient"
                :index-name="algolia.index"
                :future="{ preserveSharedStateOnUnmount: true }"
                class="fixed inset-0 z-[60] flex flex-col bg-white text-gray-600 dark:bg-gray-900 dark:text-gray-300"
            >
                <ais-configure
                    :filters="filters"
                    :hits-per-page.camel="24"
                    :attributes-to-retrieve.camel="['id', 'title', 'brand', 'price', 'price_old', 'discount', 'in_stock', 'stock', 'productID', 'default_variant.id', 'default_variant.sku', 'variants.id', 'variants.sku', 'variants.name', 'variants.um', 'variants.qty', 'variants.in_stock', 'variants.price_selling.price', 'image_versions.small', 'first_image']"
                    :attributes-to-highlight.camel="[]"
                />

                <header class="flex h-16 shrink-0 items-center justify-between gap-4 border-0 border-b border-solid border-gray-200 px-6 dark:border-gray-700">
                    <h2 id="offer-picker-title" class="text-lg font-semibold text-gray-800 dark:text-gray-100">Adaugă produse la ofertă</h2>
                    <button type="button" :class="iconButton" aria-label="Închide" @click="$emit('close')">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" class="h-5 w-5" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
                    </button>
                </header>

                <div class="relative min-h-0 flex-1 overflow-y-auto lg:grid lg:grid-cols-[250px_minmax(0,1fr)_320px] lg:overflow-hidden 2xl:grid-cols-[290px_minmax(0,1fr)_400px]">
                    <!-- Filters -->
                    <aside aria-label="Filtre" :inert="!! preview" class="border-0 border-solid border-gray-200 p-6 dark:border-gray-700 lg:overflow-y-auto lg:border-r">
                        <div class="flex items-center justify-between gap-2">
                            <h3 class="m-0">
                                <button type="button" class="flex items-center gap-2 text-base font-bold uppercase text-gray-800 dark:text-gray-100 lg:pointer-events-none" :aria-expanded="filtersOpen" @click="filtersOpen = ! filtersOpen">
                                    Filtrează
                                    <svg viewBox="0 0 20 20" fill="currentColor" class="h-4 w-4 lg:hidden" :class="{ 'rotate-180': filtersOpen }" aria-hidden="true"><path d="M5.2 7.2a.75.75 0 0 1 1.06 0L10 10.94l3.74-3.74a.75.75 0 1 1 1.06 1.06l-4.27 4.27a.75.75 0 0 1-1.06 0L5.2 8.26a.75.75 0 0 1 0-1.06Z" /></svg>
                                </button>
                            </h3>
                            <ais-clear-refinements>
                                <template #default="{ canRefine, refine }">
                                    <button v-show="canRefine || priceFilter" type="button" :class="textButton" @click="clear(refine)">Șterge filtrele</button>
                                </template>
                            </ais-clear-refinements>
                        </div>
                            <ais-stats>
                                <template #default="{ nbHits }">
                                    <p class="mt-1 whitespace-nowrap text-sm tabular-nums text-gray-500 dark:text-gray-400" aria-live="polite" data-total>{{ plural(nbHits, 'produs', 'produse') }}</p>
                                </template>
                            </ais-stats>

                        <div class="lg:block" :class="{ hidden: ! filtersOpen }">
                            <details open :class="filterSection">
                                <summary :class="filterTitle">Disponibilitate</summary>
                                <ais-refinement-list v-for="flag in flags" :key="flag.attribute" :attribute="flag.attribute" :transform-items="onlyYes">
                                    <template #default="{ items, refine }">
                                        <label v-for="item in items" :key="item.value" :class="filterRow">
                                            <input type="checkbox" class="checkbox" :checked="item.isRefined" @change="refine(item.value)">
                                            <span class="min-w-0 flex-1">{{ flag.label }}</span>
                                            <span :class="filterCount">({{ item.count }})</span>
                                        </label>
                                    </template>
                                </ais-refinement-list>
                            </details>

                            <details open :class="filterSection">
                                <summary :class="filterTitle">Categorii</summary>
                                <category-tree :categories="categories" />
                            </details>

                            <details open :class="filterSection">
                                <summary :class="filterTitle">Brand</summary>
                                <input v-model="brandQuery" type="search" placeholder="Caută brand" aria-label="Caută brand" class="mb-2" :class="priceInput">
                                <ais-refinement-list attribute="brand" :limit="1000" :sort-by="['isRefined', 'count:desc', 'name:asc']">
                                    <template #default="{ items, refine }">
                                        <label v-for="item in brands(items)" :key="item.value" :class="filterRow">
                                            <input type="checkbox" class="checkbox" :checked="item.isRefined" @change="refine(item.value)">
                                            <span class="min-w-0 flex-1">{{ item.label }}</span>
                                            <span :class="filterCount">({{ item.count }})</span>
                                        </label>
                                        <p v-if="! brands(items).length" class="text-sm text-gray-500 dark:text-gray-400">Niciun brand găsit.</p>
                                        <button v-if="! brandQuery && items.length > brandLimit" type="button" class="mt-1" :class="textButton" @click="allBrands = ! allBrands">
                                            {{ allBrands ? 'Mai puține' : 'Toate brandurile' }}
                                        </button>
                                    </template>
                                </ais-refinement-list>
                            </details>

                            <details open :class="filterSection">
                                <summary :class="filterTitle">Preț</summary>
                                <label v-for="range in priceRanges" :key="range.label" :class="filterRow">
                                    <input type="checkbox" class="checkbox" :checked="isRange(range)" @change="isRange(range) ? setPrice() : setPrice(range.min, range.max)">
                                    <span class="min-w-0 flex-1">{{ range.label }}</span>
                                </label>
                                <div class="mt-2 flex items-center gap-2">
                                    <input v-model.lazy="priceMin" type="number" min="0" placeholder="min" aria-label="Preț minim, lei" :class="priceInput">
                                    <span aria-hidden="true">–</span>
                                    <input v-model.lazy="priceMax" type="number" min="0" placeholder="max" aria-label="Preț maxim, lei" :class="priceInput">
                                </div>
                            </details>
                        </div>
                    </aside>

                    <!-- Products -->
                    <main :inert="!! preview" class="flex min-h-0 min-w-0 flex-col">
                        <ais-current-refinements>
                            <template #default="{ items }">
                                <!-- The wrapper stays: an empty slot would bring in the default markup of the library. -->
                                <div v-show="items.length || priceFilter"><ul class="m-0 flex list-none flex-wrap gap-2 p-0 px-6 pt-5" aria-label="Filtre aplicate">
                                    <template v-for="item in items" :key="item.attribute">
                                        <li v-for="refinement in item.refinements" :key="refinement.value">
                                            <button type="button" :class="chip" :aria-label="`Scoate filtrul ${filterLabel(refinement)}`" @click="removeFilter(() => item.refine(refinement))">{{ filterLabel(refinement) }}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" class="h-4 w-4 shrink-0" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg></button>
                                        </li>
                                    </template>
                                    <li v-if="priceFilter">
                                        <button type="button" :class="chip" :aria-label="`Scoate filtrul ${priceLabel}`" @click="removeFilter(() => setPrice())">{{ priceLabel }}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" class="h-4 w-4 shrink-0" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg></button>
                                    </li>
                                </ul></div>
                            </template>
                        </ais-current-refinements>
                        <div class="flex shrink-0 flex-wrap items-center gap-4 px-6 py-5">
                            <ais-search-box class="min-w-[240px] flex-1">
                                <template #default="{ currentRefinement, refine }">
                                    <div class="relative">
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" class="pointer-events-none absolute left-3 top-3 h-5 w-5 text-gray-400" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
                                        <input
                                           
                                            type="search"
                                            class="block h-11 w-full rounded-lg border border-solid border-gray-300 bg-white pl-10 pr-4 text-base text-gray-800 placeholder:text-gray-500 dark:placeholder:text-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100 dark:focus:ring-primary-800"
                                            placeholder="Caută după denumire sau cod"
                                            aria-label="Caută produse după denumire sau cod"
                                            :value="currentRefinement"
                                            @vue:mounted="({ el }) => el.focus()"
                                            @input="refine($event.currentTarget.value)"
                                        >
                                    </div>
                                </template>
                            </ais-search-box>
                            <ais-sort-by :items="sortItems">
                                <template #default="{ items, currentRefinement, refine }">
                                    <select class="h-11 rounded-lg border border-solid border-gray-300 bg-white pl-3 pr-9 text-sm text-gray-800 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100 dark:focus:ring-primary-800" aria-label="Sortează după" :value="currentRefinement" @change="refine($event.currentTarget.value)">
                                        <option v-for="item in items" :key="item.value" :value="item.value">{{ item.label }}</option>
                                    </select>
                                </template>
                            </ais-sort-by>
                        </div>

                        <div ref="results" class="min-h-0 flex-1 px-6 pb-6 lg:overflow-y-auto">
                            <ais-hits :transform-items="loadInfo">
                                <template #default="{ items }">
                                    <p v-if="! items.length" class="rounded-lg bg-gray-50 p-10 text-center text-sm dark:bg-gray-800">Niciun produs găsit. Încearcă alt cuvânt sau scoate din filtre.</p>
                                    <ul v-else aria-label="Produse" class="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(210px,1fr))] gap-4 p-0">
                                        <li v-for="item in items" :key="item.objectID" class="flex flex-col overflow-hidden rounded-xl border border-solid border-gray-200 dark:border-gray-700 dark:bg-gray-800">
                                            <!-- White behind the photo in dark mode too: product photos have a white background. -->
                                            <div class="relative flex h-32 items-center justify-center border-0 border-b border-solid border-gray-200 bg-white p-3 dark:border-gray-700">
                                                <span v-if="item.discount > 0" class="absolute left-2 top-2 rounded bg-gray-100 px-2 py-1 text-xs font-bold text-gray-800">-{{ item.discount }}%</span>
                                                <status-badge class="pointer-events-none absolute right-2 top-2" :info="info[item.id]" />
                                                <!-- The mouse shortcut of the eye button below. -->
                                                <button type="button" tabindex="-1" aria-hidden="true" class="flex h-full w-full cursor-pointer items-center justify-center" @click="openPreview(item, $event)">
                                                    <img :src="image(item)" alt="" loading="lazy" class="max-h-full max-w-full object-contain">
                                                </button>
                                            </div>
                                            <div class="flex flex-1 flex-col p-4">
                                                <p v-if="item.brand" class="truncate text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">{{ item.brand }}</p>
                                                <h3 class="mt-1 text-sm font-semibold leading-snug text-gray-800 dark:text-gray-100">
                                                    <button type="button" class="rounded text-left hover:text-primary-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 dark:hover:text-primary-400" :title="title(item)" @click="openPreview(item, $event)"><span class="line-clamp-3">{{ title(item) }}</span></button>
                                                </h3>
                                                <dl class="m-0 mt-2 grid grid-cols-[auto_minmax(0,1fr)] gap-x-2 gap-y-0.5 text-xs">
                                                    <template v-if="item.productID">
                                                        <dt class="text-gray-500 dark:text-gray-400">Cod produs</dt>
                                                        <dd class="m-0 break-words font-semibold text-gray-700 dark:text-gray-200">{{ item.productID }}</dd>
                                                    </template>
                                                    <dt class="text-gray-500 dark:text-gray-400">SKU</dt>
                                                    <dd class="m-0 break-words font-semibold text-gray-700 dark:text-gray-200">{{ item.default_variant?.sku }}</dd>
                                                    <dt class="text-gray-500 dark:text-gray-400">{{ item.variants?.length > 1 ? 'Stoc total' : 'Stoc' }}</dt>
                                                    <dd class="m-0 font-semibold tabular-nums" :class="stockColor(item.in_stock)" data-stock>{{ item.in_stock && item.stock > 0 ? quantityOf(item.stock, item.variants?.[0]?.um) : stock(item.in_stock) }}</dd>
                                                </dl>
                                                <sku-info v-if="! (item.variants?.length > 1)" class="mt-2" :sku="info[item.id]?.items[item.default_variant?.id]" />
                                                <variant-list v-else class="mt-3 max-h-64 overflow-y-auto" tabindex="0" :info="info[item.id]" :item="item" :quantities="quantities" :busy="busy" @add="(...line) => $emit('add', ...line)" />
                                                <div class="mt-auto flex items-end justify-between gap-2 pt-3">
                                                    <div class="min-w-0">
                                                        <div class="flex flex-wrap items-baseline gap-x-2 tabular-nums">
                                                            <span class="whitespace-nowrap text-sm font-bold text-gray-800 dark:text-gray-100" data-price><small v-if="productPrice(item).from" class="text-xs font-normal">de la </small>{{ price(productPrice(item).value) }}</span>
                                                            <s v-if="item.price_old > item.price && ! productPrice(item).from" class="whitespace-nowrap text-xs text-gray-500 dark:text-gray-400">{{ price(item.price_old) }}</s>
                                                        </div>
                                                    </div>
                                                    <div class="flex shrink-0 gap-2">
                                                    <button type="button" class="flex h-9 w-9 items-center justify-center rounded-md border border-solid border-gray-300 text-gray-600 transition-colors hover:border-primary-500 hover:text-primary-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 dark:border-gray-600 dark:text-gray-300 dark:hover:text-primary-400" title="Vezi detaliile produsului" :aria-label="`Detalii ${title(item)}`" @click="openPreview(item, $event)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5" aria-hidden="true"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" /><circle cx="12" cy="12" r="3" /></svg></button>
                                                    <!-- With several variants, each SKU has its own button above. -->
                                                    <add-button v-if="! (item.variants?.length > 1)" small :busy="busy" :quantity="quantities[`${item.id}|${item.default_variant?.sku}`]" :label="`${title(item)}, SKU ${item.default_variant?.sku}`" @click="$emit('add', item)" />
                                                    </div>
                                                </div>
                                            </div>
                                        </li>
                                    </ul>
                                </template>
                            </ais-hits>

                            <ais-pagination :padding="2">
                                <template #default="{ currentRefinement, nbPages, pages, isFirstPage, isLastPage, refine }">
                                    <div v-show="nbPages > 1"><nav class="mt-6 flex flex-wrap justify-center gap-1" aria-label="Paginile cu produse">
                                        <button type="button" :class="pageButton" :disabled="isFirstPage" aria-label="Pagina anterioară" @click="goTo(refine, currentRefinement - 1)">‹</button>
                                        <button v-for="page in pages" :key="page" type="button" :class="[pageButton, page === currentRefinement && 'bg-primary-600 text-white hover:bg-primary-600 dark:bg-primary-500 dark:text-gray-900']" :aria-current="page === currentRefinement ? 'page' : null" @click="goTo(refine, page)">{{ page + 1 }}</button>
                                        <button type="button" :class="pageButton" :disabled="isLastPage" aria-label="Pagina următoare" @click="goTo(refine, currentRefinement + 1)">›</button>
                                    </nav></div>
                                </template>
                            </ais-pagination>
                        </div>
                    </main>

                    <!-- Over the filters and the products, so that both keep their state; the offer stays in view. -->
                    <product-preview
                        v-if="preview"
                        :key="preview.id"
                        class="fixed inset-x-0 bottom-0 top-16 z-10 lg:absolute lg:inset-y-0 lg:left-0 lg:right-[320px] 2xl:right-[400px]"
                        :item="preview"
                        :info="info[preview.id]"
                        :quantities="quantities"
                        :busy="busy"
                        @add="(...line) => $emit('add', ...line)"
                        @close="closePreview"
                    />

                    <!-- Offer -->
                    <aside aria-label="Produsele din ofertă" class="flex min-h-0 flex-col border-0 border-solid border-gray-200 dark:border-gray-700 lg:border-l">
                        <div class="flex min-h-8 shrink-0 items-center justify-between px-6 pb-3 pt-6">
                            <h3 class="text-base font-bold uppercase text-gray-800 dark:text-gray-100">În ofertă</h3>
                            <span class="text-sm tabular-nums text-gray-500 dark:text-gray-400" role="status">{{ plural(offerItems.length, 'produs', 'produse') }}</span>
                        </div>

                        <p v-if="! offerItems.length" class="mx-6 rounded-lg bg-gray-50 p-6 text-center text-sm dark:bg-gray-800">Niciun produs în ofertă. Adaugă-le din lista alăturată.</p>
                        <ul v-else class="m-0 min-h-0 flex-1 list-none divide-x-0 divide-y divide-solid divide-gray-100 p-0 px-6 dark:divide-gray-700 lg:overflow-y-auto">
                            <li v-for="item in offerItems" :key="item.id" class="flex gap-3 py-3">
                                <div class="flex h-14 w-14 shrink-0 items-center justify-center rounded bg-white">
                                    <img :src="item.attributes.image" alt="" loading="lazy" class="max-h-full max-w-full object-contain">
                                </div>
                                <div class="min-w-0 flex-1">
                                    <div class="flex items-start gap-1">
                                        <div class="min-w-0 flex-1">
                                            <p class="line-clamp-2 text-sm font-semibold leading-snug text-gray-800 dark:text-gray-100" :title="item.name">{{ item.name }}</p>
                                            <p class="truncate text-xs text-gray-500 dark:text-gray-400" :title="lineDetails(item)">{{ lineDetails(item) }}</p>
                                        </div>
                                        <button type="button" :class="iconButton" :disabled="busy" :aria-label="`Scoate ${item.name} din ofertă`" @click="$emit('remove', item.id)">
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5" aria-hidden="true"><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                                        </button>
                                    </div>
                                    <div class="mt-1 flex items-center justify-between gap-2 text-sm tabular-nums">
                                        <span class="text-gray-500 dark:text-gray-400">{{ item.quantity }} × {{ price(item.price) }}</span>
                                        <span class="whitespace-nowrap font-bold text-gray-800 dark:text-gray-100">{{ price(item.total) }}</span>
                                    </div>
                                </div>
                            </li>
                        </ul>

                        <div class="mt-auto shrink-0 border-0 border-t border-solid border-gray-200 p-6 dark:border-gray-700">
                            <div v-if="Number(cart.general_discount)" class="mb-2 flex items-baseline justify-between text-sm">
                                <span>Discount suplimentar</span>
                                <span class="font-semibold tabular-nums">{{ price(-cart.general_discount) }}</span>
                            </div>
                            <div class="flex items-baseline justify-between">
                                <span class="text-sm">Total ofertă<small class="block text-xs text-gray-500 dark:text-gray-400">cu TVA</small></span>
                                <span class="text-xl font-bold tabular-nums text-gray-800 dark:text-gray-100">{{ price(cart.total) }}</span>
                            </div>
                            <div v-if="cart.profit && offerItems.length" class="mt-2 text-sm" data-profit>
                                <div v-if="cart.profit.profit !== null" class="flex items-baseline justify-between gap-2">
                                    <span>Marjă brută<help-tip label="Marjă brută" :text="offerMarginHelp(cart.profit)" /><small class="block text-xs text-gray-500 dark:text-gray-400">fără TVA</small></span>
                                    <span class="whitespace-nowrap font-semibold tabular-nums" :class="profitColor(cart.profit.profit)">{{ price(cart.profit.profit) }} ({{ percent(cart.profit.margin) }})</span>
                                </div>
                                <p v-if="cart.profit.missing" class="mt-1 text-xs text-gray-500 dark:text-gray-400">{{ cart.profit.profit === null ? 'Marja brută nu se poate calcula: lipsesc prețurile de achiziție.' : `${missingCosts(cart.profit.missing)}.` }}</p>
                            </div>
                            <button type="button" class="mt-4 min-h-11 w-full rounded-md bg-primary-600 px-4 text-sm font-bold text-white transition-colors hover:bg-primary-700 dark:bg-primary-500 dark:hover:bg-primary-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 dark:text-gray-900" @click="$emit('close')">Înapoi la ofertă</button>
                        </div>
                    </aside>
                </div>
            </ais-instant-search>
        </div>
    </Teleport>
</template>

<script>
import { AisClearRefinements, AisConfigure, AisCurrentRefinements, AisHits, AisInstantSearch, AisPagination, AisRefinementList, AisSearchBox, AisSortBy, AisStats } from 'vue-instantsearch/vue3/es';
import { liteClient as algoliasearch } from 'algoliasearch/lite';
import { markRaw } from 'vue';
import AddButton from './AddButton';
import CategoryTree from './CategoryTree';
import HelpTip from './HelpTip';
import ProductPreview from './ProductPreview';
import SkuInfo from './SkuInfo';
import StatusBadge from './StatusBadge';
import VariantList from './VariantList';
import { image, missingCosts, number, offerMarginHelp, percent, price, productPrice, profitColor, quantityOf, stock, stockColor, title } from '../format';

const PRICE_STEPS = [100, 500, 1000, 2500, 5000];
const plain = text => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

export default {
    components: { AddButton, AisClearRefinements, AisConfigure, AisCurrentRefinements, AisHits, AisInstantSearch, AisPagination, AisRefinementList, AisSearchBox, AisSortBy, AisStats, CategoryTree, HelpTip, ProductPreview, SkuInfo, StatusBadge, VariantList },

    props: {
        show: Boolean,
        busy: Boolean,
        algolia: { type: Object, required: true },
        categories: { type: Array, default: () => [] },
        cart: { type: Object, required: true },
    },

    emits: ['add', 'remove', 'close'],

    data() {
        return {
            searchClient: markRaw(algoliasearch(this.algolia.app_id, this.algolia.app_search_key)),
            preview: null,
            info: {},
            filtersOpen: false,
            priceMin: '',
            priceMax: '',
            brandQuery: '',
            brandLimit: 8,
            allBrands: false,
            flags: [{ attribute: 'in_stock', label: 'În stoc' }, { attribute: 'in_promo', label: 'Promoții' }],
            sortItems: [
                { value: this.algolia.index, label: 'Sortează după: relevanță' },
                { value: `${this.algolia.index}_price_asc`, label: 'Preț crescător' },
                { value: `${this.algolia.index}_price_desc`, label: 'Preț descrescător' },
            ],
            priceRanges: [
                { label: `sub ${number(PRICE_STEPS[0])} lei`, min: '', max: PRICE_STEPS[0] },
                ...PRICE_STEPS.slice(1).map((max, i) => ({ label: `${number(PRICE_STEPS[i])} – ${number(max)} lei`, min: PRICE_STEPS[i], max })),
                { label: `peste ${number(PRICE_STEPS.at(-1))} lei`, min: PRICE_STEPS.at(-1), max: '' },
            ],
            chip: 'flex min-h-8 items-center gap-1.5 rounded-full border border-solid border-primary-300 bg-primary-50 px-3 text-left text-sm font-semibold text-primary-700 transition-colors hover:bg-primary-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 dark:border-primary-700 dark:bg-primary-900 dark:text-primary-100 dark:hover:bg-primary-800',
            filterSection: 'group mt-6',
            filterTitle: "mb-2 flex cursor-pointer list-none items-center justify-between rounded text-sm font-bold text-gray-800 after:text-xl after:font-normal after:leading-none after:content-['+'] group-open:after:content-['–'] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 dark:text-gray-100 [&::-webkit-details-marker]:hidden",
            filterRow: 'flex min-h-8 cursor-pointer items-center gap-2 py-1 text-sm hover:text-gray-900 dark:hover:text-white',
            filterCount: 'shrink-0 text-xs tabular-nums text-gray-500 dark:text-gray-400',
            priceInput: 'h-10 w-full min-w-0 rounded-lg border border-solid border-gray-300 bg-white px-3 text-sm text-gray-800 placeholder:text-gray-500 dark:placeholder:text-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100 dark:focus:ring-primary-800',
            textButton: 'whitespace-nowrap rounded text-sm font-semibold text-primary-600 hover:text-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 dark:text-primary-400',
            iconButton: 'flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-gray-500 dark:text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 disabled:cursor-wait dark:hover:bg-gray-700 dark:hover:text-gray-100',
            pageButton: 'h-9 min-w-9 rounded-md px-3 text-sm font-semibold tabular-nums hover:bg-gray-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 disabled:cursor-not-allowed disabled:opacity-40 dark:hover:bg-gray-700',
        };
    },

    computed: {
        priceFilter() {
            return [
                this.priceMin !== '' && `price >= ${Number(this.priceMin)}`,
                this.priceMax !== '' && `price <= ${Number(this.priceMax)}`,
            ].filter(Boolean).join(' AND ');
        },

        filters() {
            return ['__soft_deleted:0', this.priceFilter].filter(Boolean).join(' AND ');
        },

        offerItems() {
            return Object.values(this.cart.items || {});
        },

        quantities() {
            return Object.fromEntries(this.offerItems.map(item => [`${item.attributes.product_id}|${item.sku}`, item.quantity]));
        },

        priceLabel() {
            const [min, max] = [this.priceMin, this.priceMax].map(value => value === '' ? '' : number(Number(value)));

            return min && max ? `${min} – ${max} lei` : (min ? `peste ${min} lei` : `sub ${max} lei`);
        },
    },

    watch: {
        show: { immediate: true, handler: 'toggled' },
    },

    beforeUnmount() {
        this.lockPage(false);
    },

    methods: {
        image, missingCosts, offerMarginHelp, percent, price, productPrice, profitColor, quantityOf, stock, stockColor, title,

        /** Status, blocked stock and purchase price are not in the search index: they come from the platform, for the products on screen. */
        loadInfo(items) {
            clearTimeout(this.infoTimer);
            this.infoTimer = setTimeout(() => {
                const ids = items.map(({ id }) => id).filter(id => ! this.info[id]);

                ids.length && Nova.request().get('/crm/offer/products', { params: { ids } }).then(({ data }) => Object.assign(this.info, data)).catch(() => {});
            }, 250);

            return items;
        },

        openPreview(item, { currentTarget }) {
            this.previewOpener = currentTarget;
            this.preview = item;
        },

        escape({ key }) {
            if (key === 'Escape') {
                this.preview ? this.closePreview() : this.$emit('close');
            }
        },

        closePreview() {
            this.preview = null;
            this.$nextTick(() => this.previewOpener?.focus());
        },

        toggled(show) {
            this.lockPage(show);
            show ? this.$nextTick(this.focusSearch) : this.opener?.focus();
        },

        focusSearch() {
            this.$refs.dialog?.querySelector('main input[type=search]')?.focus();
        },

        /** The clicked chip disappears: the focus moves to the search box, so that Esc and Tab keep working in the window. */
        removeFilter(remove) {
            remove();
            this.focusSearch();
        },

        filterLabel({ attribute, value, label }) {
            if (attribute !== 'categories_tree_ids') {
                return this.flags.find(flag => flag.attribute === attribute)?.label || label;
            }

            const titles = [];
            let category = this.categories.find(({ id }) => id === Number(value));

            while (category && titles.length < 10) {
                titles.unshift(category.title);
                category = this.categories.find(({ id }) => id === category.parent_id);
            }

            return titles.join(' > ') || label;
        },

        brands(items) {
            return this.brandQuery
                ? items.filter(item => plain(item.label).includes(plain(this.brandQuery.trim())))
                : items.slice(0, this.allBrands ? items.length : this.brandLimit);
        },

        /** The page behind neither scrolls nor takes focus while the window is open. */
        lockPage(locked) {
            if (locked) {
                this.opener = document.activeElement;
            }

            // On the document: a button that disappears after the click (a removed line) takes the focus out of the window.
            document[locked ? 'addEventListener' : 'removeEventListener']('keydown', this.escape);
            document.documentElement.style.overflow = locked ? 'hidden' : '';
            document.getElementById('app')?.toggleAttribute('inert', locked);
        },

        goTo(refine, page) {
            refine(page);
            this.$refs.results.scrollTo({ top: 0 });
        },

        setPrice(min = '', max = '') {
            this.priceMin = min;
            this.priceMax = max;
        },

        isRange(range) {
            return this.priceMin === range.min && this.priceMax === range.max;
        },

        clear(refine) {
            this.setPrice();
            this.brandQuery = '';
            refine();
            this.focusSearch();
        },

        onlyYes(items) {
            return items.filter(item => ['1', 'true'].includes(item.value));
        },

        lineDetails(item) {
            return [item.sku, item.attributes.size].filter(Boolean).join(' · ');
        },

        plural(count, one, many) {
            return `${number(count)} ${count === 1 ? one : (count % 100 >= 20 || (count && count % 100 === 0)) ? `de ${many}` : many}`;
        },
    },
};
</script>
