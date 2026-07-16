<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use Illuminate\Support\Facades\DB;

use Inertia\Inertia;

use Illuminate\Support\Str;

use Exception;

use App\Models\Permission;

use App\Http\Requests\PermissionFormRequest;


class PermissionController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $permissionsQuery = Permission::query();

        // Count before applying filter
        $totalCount = $permissionsQuery->count();

        if ($request->filled('search')) {
            $search = $request->input('search');
            $permissionsQuery->where(function ($query) use ($search) {
                $query->where('name', 'like', "%{$search}%")
                    ->orWhere('label', 'like', "%{$search}%");
            });
        }

        // Count after applying
        $filteredCount = $permissionsQuery->count();

        $perpage = (int) ($request->perPage ?: 10);

        if ($perpage === -1) {
            $allPermissions = $permissionsQuery
                ->latest()
                ->get()->transform(fn($permission) => [
                    'id' => $permission->id,
                    'module' => $permission->module,
                    'name' => $permission->name,
                    'label' => $permission->label,
                    'description' => $permission->description,
                    'created_at' => $permission->created_at->format('d M Y'),
                ]);

            $permissions = [
                'data' => $allPermissions,
                'total' => $filteredCount,
                'per_page' => $perpage,
                'from' => 1,
                'to' => $filteredCount,
                'links' => [],
            ];
        } else {
            $permissions = $permissionsQuery
                ->latest()
                ->paginate($perpage)
                ->withQueryString();

            $permissions->getCollection()->transform(fn($permission) => [
                'id' => $permission->id,
                'module' => $permission->module,
                'name' => $permission->name,
                'label' => $permission->label,
                'description' => $permission->description,
                'created_at' => $permission->created_at->format('d M Y'),
            ]);
        }

        return Inertia::render('permissions/index', [
            'permissions' => $permissions,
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
    public function store(PermissionFormRequest $request)
    {
        DB::beginTransaction();

        try {

            Permission::create([
                'module'      => $request->module,
                'label'       => $request->label,
                'name'        => Str::slug($request->label),
                'description' => $request->description,
            ]);

            DB::commit();
            return redirect()
                ->route('permissions.index')
                ->with('success', 'Permission created successfully.');
        } catch (Exception $e) {
            DB::rollBack();
            return redirect()
                ->back()
                ->with('error', 'Failed to create permission.');
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(PermissionFormRequest $request, Permission $permission)
    {
        DB::beginTransaction();

        try {
            $permission->update([
                'module' => $request->module,
                'label' => $request->label,
                'name' => Str::slug($request->label),
                'description' => $request->description,
            ]);

            DB::commit();

            return redirect()
                ->route('permissions.index')
                ->with('success', 'Permission updated successfully.');
        } catch (Exception $e) {
            DB::rollBack();
            return redirect()
                ->back()
                ->with('error', 'Failed to update permission.');
        }
    }

    /**
     * Remove the specified resource from storage.
     */

    public function destroy(Permission $permission)
    {
        try {
            DB::beginTransaction();

            if ($permission) {
                $permission->delete();
            }

            DB::commit();

            return redirect()
                ->route('permissions.index')
                ->with('success', 'Permission deleted successfully');

        } catch (Exception $e) {
            DB::rollBack();

            return redirect()
                ->back()
                ->with('error', "An error occured, please try again");
        }
    }
}
