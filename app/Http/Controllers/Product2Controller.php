<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Http\Requests\ProductFormRequest;

use Inertia\Inertia;

use App\Models\Product;

use Illuminate\Support\Facades\Log;

use Illuminate\Support\Facades\Storage;

use Exception;

class Product2Controller extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $productsQuery = Product::query();

        // Count before applying filter
        $totalCount = $productsQuery->count();

        if ($request->filled('search')) {
            $search = $request->input('search');
            $productsQuery->where(function ($query) use ($search) {
                $query->where('name', 'like', "%{$search}%")
                    ->orWhere('description', 'like', "%{$search}%")
                    ->orWhere('price', 'like', "%{$search}%");
            });
        }

        // Count after applying
        $filteredCount = $productsQuery->count();

        $perpage = (int) ($request->perPage ?: 10);

        if ($perpage === -1) {
            $allProducts = $productsQuery
                ->latest()
                ->get()->transform(fn($product) => [
                    'id' => $product->id,
                    'name' => $product->name,
                    'description' => $product->description,
                    'price' => $product->price,
                    'featured_image' => $product->featured_image,
                    'featured_image_original_name' => $product->featured_image_original_name,
                    'created_at' => $product->created_at->format('d M Y'),
                ]);

            $products = [
                'data' => $allProducts,
                'total' => $filteredCount,
                'per_page' => $perpage,
                'from' => 1,
                'to' => $filteredCount,
                'links' => [],
            ];
        } else {
            $products = $productsQuery
                ->latest()
                ->paginate($perpage)
                ->withQueryString();

            $products->getCollection()->transform(fn($product) => [
                'id' => $product->id,
                'name' => $product->name,
                'description' => $product->description,
                'price' => $product->price,
                'featured_image' => $product->featured_image,
                'featured_image_original_name' => $product->featured_image_original_name,
                'created_at' => $product->created_at->format('d M Y'),
            ]);
        }

        return Inertia::render('products2/index', [
            'products' => $products,
            'filters' => $request->only('search', 'perPage'),
            'totalCount' => $totalCount,
            'filteredCount' => $filteredCount,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('products2/product-form');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        try {

            $featureImage = null;
            $featureImageOriginalName = null;

            if ($request->hasFile('featured_image')) {
                $featureImage = $request->file('featured_image');
                $featureImageOriginalName = $featureImage->getClientOriginalName();
                $featureImage = $featureImage->store('products', 'public');
            }

            $product = Product::create([
                'name' => $request->name,
                'description' => $request->description,
                'price' => $request->price,
                'featured_image' => $featureImage,
                'featured_image_original_name' => $featureImageOriginalName,
            ]);

            if ($product) {
                return redirect()
                    ->route('products2.index')
                    ->with('success', 'Product created successfully');
            } else {
                return
                    redirect()
                    ->route('products2.index')
                    ->with('error', 'Unable to create product, try again later');
            }
        } catch (Exception $e) {
            Log::error('Product creation failed:' . $e->getMessage());
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(Product $product2)
    {
        return Inertia::render('products2/product-form', [
            'product' => $product2,
            'isView' => true
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Product $product2)
    {
        return Inertia::render('products2/product-form', [
            'product' => $product2,
            'isEdit' => true,
            'test' => 'Ghafor',
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(ProductFormRequest $request, Product $product2)
    {
        try {
            if ($product2) {
                $featureImage = null;
                $featureImageOriginalName = null;

                if ($request->hasFile('featured_image')) {

                    // delete old image
                    if ($product2->featured_image) {
                        Storage::disk('public')->delete($product2->featured_image);
                    }

                    $featureImage = $request->file('featured_image');
                    $featureImageOriginalName = $featureImage->getClientOriginalName();
                    $featureImage = $featureImage->store('products', 'public');

                    $product2->featured_image = $featureImage;
                    $product2->featured_image_original_name = $featureImageOriginalName;
                }

                $product2->name = $request->name;
                $product2->description = $request->description;
                $product2->price = $request->price;

                $product2->save();

                return redirect()
                    ->route('products2.index')
                    ->with('success', 'Product updated successfully');
            } else {
                return
                    redirect()
                    ->back()
                    ->with('error', 'Unable to update product, try again later');
            }
        } catch (Exception $e) {
            return
                redirect()
                ->back()
                ->with('error', $e->getMessage());
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Product $product2)
    {
        try {
            if ($product2) {

                if ($product2->featured_image) {
                    Storage::disk('public')->delete($product2->featured_image);
                }

                $product2->delete();
                return redirect()
                    ->route('products2.index')
                    ->with('success', 'Product delete successfully');
            }
        } catch (Exception $e) {
            return
                redirect()
                ->back()
                ->with('error', $e->getMessage());
        }
    }

    public function invoice(Product $products2)
    {
        return Inertia::render('products2/invoice', [
            'product' => $products2,
            'isPaid' => true,
            'items' => [
                ['name' => 'Item 1', 'price' => 40],
                ['name' => 'Item 2', 'price' => 50],
                ['name' => 'Item 3', 'price' => 60],
            ],
            'user' => [
                'name' => 'John Doe',
                'address' => '123 Main St, Anytown, USA',
                'email' => 'john.doe@example.com',
            ],
        ]);
    }
}
