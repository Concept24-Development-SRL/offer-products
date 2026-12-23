<p align="center"><a href="https://www.concept24.ro" target="_blank"><img src="https://www.concept24.ro/images/settings/cRMRwgu8VIrFOtTQYJbAOzRkhV8jdMOL8Yy7qQcJ.png" width="400" alt="C24 CMS"></a></p>

# Offer Products

A Laravel Nova field for the products of a CRM offer: search a product, add it, change its quantity and price, apply a discount.

> Part of the **C24CMS** e-commerce platform. The field works with the platform's own models and tables (listed under *Requirements*), so it is not a general purpose field.

## Requirements

| | Versions |
|---|---|
| PHP | 8.2 or newer |
| Laravel Nova | 5 |
| Platform code | `App\Modules\Crm\Services\OfferCartService`, `App\Support\SearchIndex` |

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

- Product search runs in the browser, in Algolia. The keys come from `ALGOLIA_APP_ID` and `ALGOLIA_APP_SEARCH` in the environment, or from the platform settings. `ALGOLIA_APP_SEARCH` must be a search-only key, because it reaches the browser. Typesense is not supported.
- Adding, changing and removing products goes through the `crm/offer/*` routes of the platform.
- When the offer is saved, the totals are calculated on the server by `OfferCartService::totalsAttributes()`, not taken from the form.

## Versions

| Version | Changes |
|---|---|
| 1.0.0 | First public version |

## License

MIT
