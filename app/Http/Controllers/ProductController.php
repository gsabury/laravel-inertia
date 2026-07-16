<?php

namespace App\Http\Controllers;

use App\Http\Requests\ProductFormRequest;

use Inertia\Inertia;

use App\Models\Product;

use Illuminate\Http\Request;

use Illuminate\Support\Facades\Log;

use Illuminate\Support\Facades\Storage;

use Exception;


class ProductController extends Controller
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

        $perpage = (int) ($request->perPage ?: 5);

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

        return Inertia::render('products/index', [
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
        return Inertia::render('products/product-form');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(ProductFormRequest $request)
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
                    ->route('products.index')
                    ->with('success', 'Product created successfully');
            } else {
                return
                    redirect()
                    ->route('products.index')
                    ->with('error', 'Unable to create product, try again later');
            }
        } catch (Exception $e) {
            Log::error('Product creation failed:' . $e->getMessage());
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(Product $product)
    {
        return Inertia::render('products/product-form', [
            'product' => $product,
            'isView' => true
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Product $product)
    {
        return Inertia::render('products/product-form', [
            'product' => $product,
            'isEdit' => true
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(ProductFormRequest $request, Product $product)
    {
        try {
            if ($product) {
                $featureImage = null;
                $featureImageOriginalName = null;

                if ($request->hasFile('featured_image')) {

                    // delete old image
                    if ($product->featured_image) {
                        Storage::disk('public')->delete($product->featured_image);
                    }

                    $featureImage = $request->file('featured_image');
                    $featureImageOriginalName = $featureImage->getClientOriginalName();
                    $featureImage = $featureImage->store('products', 'public');

                    $product->featured_image = $featureImage;
                    $product->featured_image_original_name = $featureImageOriginalName;
                }

                $product->name = $request->name;
                $product->description = $request->description;
                $product->price = $request->price;

                $product->save();

                return redirect()
                    ->route('products.index')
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
    public function destroy(Product $product)
    {
        try {
            if ($product) {

                if ($product->featured_image) {
                    Storage::disk('public')->delete($product->featured_image);
                }

                $product->delete();
                return redirect()
                    ->route('products.index')
                    ->with('success', 'Product delete successfully');
            }
        } catch (Exception $e) {
            return
                redirect()
                ->back()
                ->with('error', $e->getMessage());
        }
    }

    public function invoice(Product $product)
    {

        return Inertia::render('products/invoice', [
            'product' => $product,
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
