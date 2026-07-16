<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;


use Illuminate\Support\Facades\DB;

use Inertia\Inertia;


use Exception;

use App\Models\Role;

use App\Http\Requests\RoleFormRequest;

use App\Models\Permission;



class RoleController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $RolesQuery = Role::query()->with('permissions');

        // Count before applying filter
        $totalCount = $RolesQuery->count();

        if ($request->filled('search')) {
            $search = $request->input('search');
            $RolesQuery->where(function ($query) use ($search) {
                $query->where('name', 'like', "%{$search}%")
                    ->orWhere('label', 'like', "%{$search}%");
            });
        }

        // Count after applying
        $filteredCount = $RolesQuery->count();

        $perpage = (int) ($request->perPage ?: 2);

        if ($perpage === -1) {
            $allRoles = $RolesQuery
                ->latest()
                ->get()->transform(fn($role) => [
                    'id' => $role->id,
                    'name' => $role->name,
                    'label' => $role->label,
                    'description' => $role->description,
                    'created_at' => $role->created_at->format('d M Y'),
                    'permissions' => $role->permissions->map(fn($permission) => [
                        'id' => $permission->id,
                        'name' => $permission->name,
                        'label' => $permission->label,
                        'description' => $permission->description,
                    ]),
                ]);

            $roles = [
                'data' => $allRoles,
                'total' => $filteredCount,
                'per_page' => $perpage,
                'from' => 1,
                'to' => $filteredCount,
                'links' => [],
            ];
        } else {
            $roles = $RolesQuery
                ->latest()
                ->paginate($perpage)
                ->withQueryString();

            $roles->getCollection()->transform(fn($role) => [
                'id' => $role->id,
                'name' => $role->name,
                'label' => $role->label,
                'description' => $role->description,
                'created_at' => $role->created_at->format('d M Y'),
                'permissions' => $role->permissions->map(fn($permission) => [
                    'id' => $permission->id,
                    'name' => $permission->name,
                    'label' => $permission->label,
                    'description' => $permission->description,
                ]),
            ]);
        }

        $permissions = Permission::get()->groupBy('module');


        //dd($roles);

        return Inertia::render('roles/index', [
            'roles' => $roles,
            'filters' => $request->only('search', 'perPage'),
            'totalCount' => $totalCount,
            'filteredCount' => $filteredCount,
            'permissionList' => $permissions,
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
    public function store(RoleFormRequest $request)
    {
        try {

            $role = Role::create([
                'name' => $request->name,
                'label' => $request->label,
                'description' => $request->description,
            ]);

            if ($role) {
                if (count($request->permissions) > 0) {
                    $role->syncPermissions($request->permissions);
                }

                return redirect()->route('roles.index')->with('success', 'Role created successfully.');
            }

            return redirect()->back()->with('error', 'Unable to create role. Please try again.');
        } catch (Exception $e) {
            return redirect()->back()->with('error', 'Failed to create role.');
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
    public function update(RoleFormRequest $request, Role $role)
    {
        try {
            $role->update([
                'name' => $request->name,
                'label' => $request->label,
                'description' => $request->description,
            ]);

            if ($role) {

                if (!empty($request->permissions) && is_array($request->permissions)) {
                    $role->syncPermissions($request->permissions);
                }

                return redirect()->route('roles.index')->with('success', 'Role updated successfully.');
            }

            return redirect()->back()->with('error', 'Unable to update role. Please try again.');
        } catch (Exception $e) {
            return redirect()->back()->with('error', 'Failed to update role.');
        }
    }

    /**
     * Remove the specified resource from storage.
     */

    public function destroy(Role $role)
    {
        try {
            DB::beginTransaction();

            if ($role) {
                $role->delete();
            }

            DB::commit();

            return redirect()
                ->route('roles.index')
                ->with('success', 'Role deleted successfully');
        } catch (Exception $e) {
            DB::rollBack();
            return redirect()
                ->back()
                ->with('error', "An error occured, please try again");
        }
    }
}
