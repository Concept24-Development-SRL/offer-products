<p align="center"><a href="https://www.concept24.ro" target="_blank"><img src="https://www.concept24.ro/images/settings/cRMRwgu8VIrFOtTQYJbAOzRkhV8jdMOL8Yy7qQcJ.png" width="400" alt="C24 CMS"></a></p>

# Offer Products

A Laravel Nova field for the products of a CRM offer: search a product, add it, change its quantity and price, apply a discount.

> Part of the **C24CMS** e-commerce platform. The field works with the platform's own models and tables (listed under *Requirements*), so it is not a general purpose field.

## Requirements

| | Versions |
|---|---|
| PHP | 8.2 or newer |
| Laravel Nova | 5 |
| Platform code | `App\Modules\Crm\Services\OfferCartService`, `App\Modules\Catalog\Models\Category`, `App\Support\SearchIndex` |

## Installation

```bash
composer require concept24/offer-products
```

The service provider is discovered automatically; there is nothing to publish.

## Usage

```php
use Concept24\OfferProducts\OfferProducts;

OfferProducts::make(__('Products'), 'total_value')->hideFromIndex(),
```

## How it works

- "Cauta produse" opens a full-screen window with three columns: filters, products, the products already in the offer. Filters: availability (`in_stock`, `in_promo`), category tree on three levels (`categories_tree_ids`), brand, price (intervals or min/max). Sorting by price uses the `_price_asc` / `_price_desc` replicas.
- A product with several variants lists the SKU, price and stock of each one. Each variant has its own add button.
- Status, blocked stock, purchase price and margin are not in the search index, which is public: they come from `GET crm/offer/products`. Purchase price, margin and profit reach only users with the `crm:offer:view-margin` permission (or Super Admin); the platform calculates them in `OfferCartService`.
- The eye button, the photo or the title opens the product preview over the filters and the products. Its data comes from `GET crm/offer/product/{id}` of the platform, which also cleans the description: the package shows it with `v-html`.
- Product search runs in the browser, in Algolia. The keys come from `ALGOLIA_APP_ID` and `ALGOLIA_APP_SEARCH` (or `ALGOLIA_SEARCH`) in the environment, or from the platform settings. The search key must be a search-only key, because it reaches the browser. Typesense is not supported.
- Adding, changing and removing products goes through the `crm/offer/*` routes of the platform.
- When the offer is saved, the totals are calculated on the server by `OfferCartService::totalsAttributes()`, not taken from the form.

## Development

The assets are built inside the platform, from `packages/concept24/offer-products`: `npm install && npm run prod`. The classes are Tailwind utilities, valid only inside `.offer-picker`.

## Versions

| Version | Changes |
|---|---|
| 1.0.7 | The calculation of the margin, step by step: line total, its part of the extra discount, net sale, cost, margin; „Discount / majorare” instead of „Discount / adaos”, not to be mistaken for the markup over the cost. Product preview: the photos are a slider (arrows, swipe, thumbnails) and no longer open in a new tab |
| 1.0.6 | „Marjă brută” instead of „Profit brut”, with the calculation explained next to every figure; one table layout for the form and the offer page: product in one column, figures aligned to the right, margin in its own column, totals that add up (subtotal, discount on products, extra discount, total with VAT); Public / Draft on the photo. The explanation shows the VAT rate with a platform that sends `vat_rate`, `net` and `cost` |
| 1.0.5 | Filter order in the product window: availability, categories, brand, price |
| 1.0.4 | Product card: stock on its own row under the SKU, smaller price and buttons; with several SKUs, the price of the card is the lowest one („de la”). |
| 1.0.3 | Public / Draft status, blocked stock, purchase price and gross margin per SKU, gross profit of the offer (window, form and offer page). Needs the platform route `GET crm/offer/products`. Product preview (eye button, photo or title): gallery, technical specifications, description, technical documents, add buttons. Needs the platform route `GET crm/offer/product/{id}`. Esc works after a line is removed too |
| 1.0.2 | Each variant (SKU) has its own add button (sends `product_item_id`); brand search; applied filters above the search box, removable one by one; the chosen category is marked; the extra discount shows above the total |
| 1.0.1 | New product window: three columns, filters, sorting, pagination, stock and price per variant. Bootstrap and Element Plus removed. A refused product no longer empties the offer on screen |
| 1.0.0 | First public version |

## License

MIT
