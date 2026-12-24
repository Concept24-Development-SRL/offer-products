<?php

namespace Concept24\OfferProducts;

use App\Modules\Catalog\Models\Category;
use App\Modules\Crm\Services\OfferCartService;
use App\Support\SearchIndex;
use Illuminate\Database\Eloquent\Model;
use Laravel\Nova\Fields\Field;
use Laravel\Nova\Support\Fluent;
use Spatie\Valuestore\Valuestore;

class OfferProducts extends Field
{
    /**
     * The field's component.
     *
     * @var string
     */
    public $component = 'offer-products';

    /**
     * Fill the model's attribute with data.
     *
     * @param  Model|Fluent  $model
     */
    public function fillModelWithData(object $model, mixed $value, string $attribute): void
    {
        $model->forceFill(app(OfferCartService::class)->totalsAttributes((int) $model->id));
    }

    /**
     * Resolve the field's value.
     *
     * @param  mixed  $resource
     */
    public function resolve($resource, ?string $attribute = null): void
    {

        $settings           = Valuestore::make(storage_path('app/settings.json'));
        $algolia_app_id     = $settings->get('ALGOLIA_APP_ID');
        $algolia_app_search = $settings->get('ALGOLIA_SEARCH');

        // create data value as array
        $data = [
            'subtotal_value' => $resource->subtotal_value,
            'discount_value' => $resource->discount_value,
            'total_value'    => $resource->total_value,
            'total_quantity' => $resource->total_qty,
            'items'          => $resource->content_fields,
            'algolia'        => [
                'index'          => SearchIndex::name('website_products'),
                'app_id'         => env('ALGOLIA_APP_ID', $algolia_app_id),
                'app_search_key' => env('ALGOLIA_APP_SEARCH') ?: env('ALGOLIA_SEARCH', $algolia_app_search),
            ],
            'categories' => Category::query()->with('translations')->orderBy('order_column')->get()
                ->map(fn (Category $category): array => ['id' => $category->id, 'parent_id' => (int) $category->parent_id, 'title' => $category->title])->all(),
            'offer_id' => $resource->id,
        ];

        // attach data array to value
        $this->value = $data;
    }
}
