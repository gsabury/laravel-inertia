<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;


use Illuminate\Support\Facades\DB;

use Inertia\Inertia;


use Exception;

use App\Models\User;

use App\Models\Role;

use Illuminate\Support\Facades\Hash;

use App\Http\Requests\UserFormRequest;

use Illuminate\Support\Facades\Auth;

class UserController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        //dd(Auth::user()->roles);

        // dd(Auth::user()->getAllPermissions());

        $authUser = Auth::user();
        $authUserRole = $authUser->roles->first()?->name;

        if (! in_array($authUserRole, ['Admin', 'Viewer'])) {
            abort(403, 'Unauthorized Access Prevented');
        }


        $usersQuery = User::query()->with('roles');


        if ($authUserRole === 'Admin') {
            $usersQuery->whereHas('roles', function ($q) {
                $q->whereIn('name', ['Admin', 'Viewer']);
            });
        } elseif ($authUserRole === 'Viewer') {
            $usersQuery->whereHas('roles', function ($q) {
                $q->whereIn('name', ['Viewer']);
            });
        }

        $totalCount = $usersQuery->count();

        if ($request->filled('search')) {
            $search = $request->input('search');
            $usersQuery->where(function ($query) use ($search) {
                $query->where('name', 'like', "%{$search}%")
                    ->orWhere('email', 'like', "%{$search}%");
            });
        }

        // Count after applying
        $filteredCount = $usersQuery->count();

        $perpage = (int) ($request->perPage ?: 10);

        if ($perpage === -1) {
            $allUsers = $usersQuery
                ->latest()
                ->get()->transform(fn($user) => [
                    'id' => $user->id,
                    'name' => $user->name,
                    'email' => $user->email,
                    'created_at' => $user->created_at->format('d M Y'),
                    'role' => $user->roles->first()?->name ?? '',
                ]);

            $users = [
                'data' => $allUsers,
                'total' => $filteredCount,
                'per_page' => $perpage,
                'from' => 1,
                'to' => $filteredCount,
                'links' => [],
            ];
        } else {
            $users = $usersQuery
                ->latest()
                ->paginate($perpage)
                ->withQueryString();

            $users->getCollection()->transform(fn($user) => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'created_at' => $user->created_at->format('d M Y'),
                'role' => $user->roles->first()?->name ?? '',
            ]);
        }

        // Roles listing
        $rolesQuery = Role::query();

        if ($authUserRole === 'Admin') {
            $rolesQuery->whereIn('name', ['Admin', 'Viewer']);
        } elseif ($authUserRole === 'Viewer') {
            $rolesQuery->whereIn('name', ['Viewer']);
        }

        $roles = $rolesQuery->get();

        return Inertia::render('users/index', [
            'users' => $users,
            'filters' => $request->only('search', 'perPage'),
            'totalCount' => $totalCount,
            'filteredCount' => $filteredCount,
            'roles' => $roles,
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
    public function store(UserFormRequest $request)
    {
        try {

            $user = User::create([
                'name' => $request->name,
                'email' => $request->email,
                'password' => Hash::make($request->password),
            ]);

            if ($user) {
                $user->syncRoles($request->role);
                return redirect()->route('users.index')->with('success', 'User created with roles');
            }
        } catch (Exception $e) {
            //return redirect()->back()->with('error', 'Unable to create User. Please try again!');
            return redirect()->back()->with('error', $e->getMessage());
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
    public function update(UserFormRequest $request, User $user)
    {
        try {

            if ($user) {
                $user->name  = $request->name;
                $user->email = $request->email;

                $user->syncRoles($request->role);
                return redirect()->route('users.index')->with('success', 'User updated with roles');
            }
        } catch (Exception $e) {
            return redirect()->back()->with('error', 'Failed to update user.');
        }
    }

    /**
     * Remove the specified resource from storage.
     */

    public function destroy(User $user)
    {
        try {
            DB::beginTransaction();

            if ($user) {
                $user->delete();
            }

            DB::commit();

            return redirect()
                ->route('users.index')
                ->with('success', 'User deleted successfully');
        } catch (Exception $e) {
            DB::rollBack();
            return redirect()
                ->back()
                ->with('error', "An error occured, please try again");
        }
    }
}
