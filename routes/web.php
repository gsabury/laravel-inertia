<?php

use App\Http\Controllers\CategoryController;
use Illuminate\Support\Facades\Route;

use Inertia\Inertia;

use Laravel\Fortify\Features;

use App\Http\Controllers\ProductController;

use App\Http\Controllers\Product2Controller;

use App\Http\Controllers\PermissionController;

use App\Http\Controllers\RoleController;

use App\Http\Controllers\UserController;

Route::get('/', function () {
    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {

    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');

    Route::resource('products', ProductController::class)->middleware('permission:access-products-module');

    Route::get('products/{product}/invoice', [ProductController::class, 'invoice'])
        ->name('products.invoice')->middleware('permission:access-products-module');

    Route::resource('products2', Product2Controller::class)->parameters([
        'products2' => 'product2',
    ])->middleware('permission:access-products-module');

    Route::get('products2/{products2}/invoice', [Product2Controller::class, 'invoice'])
        ->name('products2.invoice')->middleware('permission:access-products-module');

    Route::resource('categories', CategoryController::class)->middleware('permission:access-categories-module');

    Route::resource('permissions', PermissionController::class)->middleware('permission:access-permissions-module');

    Route::resource('roles', RoleController::class)->middleware('permission:access-roles-module');

    Route::resource('users', UserController::class)->middleware('permission:access-users-module');
});

require __DIR__ . '/settings.php';
