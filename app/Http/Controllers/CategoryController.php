<?php

namespace App\Http\Controllers;

use App\Models\Category;

use Illuminate\Http\Request;

use Inertia\Inertia;

use Illuminate\Support\Str;

use Exception;

use App\Http\Requests\CategoryFormRequest;

use Illuminate\Support\Facades\Storage;

use Illuminate\Support\Facades\DB;

class CategoryController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $categoriesQuery = Category::query();

        // Count before applying filter
        $totalCount = $categoriesQuery->count();

        if ($request->filled('search')) {
            $search = $request->input('search');
            $categoriesQuery->where(function ($query) use ($search) {
                $query->where('name', 'like', "%{$search}%")
                    ->orWhere('description', 'like', "%{$search}%");
            });
        }

        // Count after applying
        $filteredCount = $categoriesQuery->count();

        $perpage = (int) ($request->perPage ?: 2);

        if ($perpage === -1) {
            $allCategories = $categoriesQuery
                ->latest()
                ->get()->transform(fn($category) => [
                    'id' => $category->id,
                    'name' => $category->name,
                    'description' => $category->description,
                    'slug' => $category->slug,
                    'image' => $category->image,
                    'created_at' => $category->created_at->format('d M Y'),
                ]);

            $categories = [
                'data' => $allCategories,
                'total' => $filteredCount,
                'per_page' => $perpage,
                'from' => 1,
                'to' => $filteredCount,
                'links' => [],
            ];
        } else {
            $categories = $categoriesQuery
                ->latest()
                ->paginate($perpage)
                ->withQueryString();

            $categories->getCollection()->transform(fn($category) => [
                'id' => $category->id,
                'name' => $category->name,
                'description' => $category->description,
                'slug' => $category->slug,
                'image' => $category->image,
                'created_at' => $category->created_at->format('d M Y'),
            ]);
        }


        return Inertia::render('categories/index', [
            'categories' => $categories,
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
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(CategoryFormRequest $request)
    {
        try {

            $categoryImagePath = null;

            if ($request->hasFile('image')) {
                $categoryImagePath = $request->file('image')->store('categories', 'public');
            }

            $category = Category::create([
                'name'        => $request->name,
                'slug'        => Str::slug($request->name),
                'description' => $request->description,
                'image'       => $categoryImagePath,
            ]);

            if ($category) {
                return redirect()->route('categories.index')->with('success', 'Category created successfully.');
            }

            return redirect()->back()->with('error', 'Unable to create category. Please try again.');
        } catch (Exception $e) {
            return redirect()->back()->with('error', 'Failed to create category.');
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(Category $category)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Category $category)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(CategoryFormRequest $request, Category $category)
    {

        try {
            $categoryImagePath = null;

            if ($request->hasFile('image')) {
                $categoryImagePath = $request->file('image')->store('categories', 'public');

                // delete old image
                if ($category->image) {
                    Storage::disk('public')->delete($category->image);
                }
            }

            $category->name        = $request->name;
            $category->slug        = Str::slug($request->name);
            $category->description = $request->description;

            if ($categoryImagePath) {
                $category->image = $categoryImagePath;
            }

            $category->save();

            if ($category) {
                return redirect()->route('categories.index')->with('success', 'Category updated successfully.');
            }

            return redirect()->back()->with('error', 'Unable to update category. Please try again.');
        } catch (Exception $e) {
            return redirect()->back()->with('error', 'Failed to update category.');
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Category $category)
    {
        try {
            DB::beginTransaction();

            if ($category) {

                if ($category->image) {
                    Storage::disk('public')->delete($category->image);
                }

                $category->delete();
            }

            DB::commit();

            return redirect()
                ->route('categories.index')
                ->with('success', 'Category deleted successfully');
        } catch (Exception $e) {
            DB::rollBack();
            return redirect()
                ->back()
                ->with('error', "An error occured, please try again");
        }
    }
}
