
<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// Frontend Home Page
Route::get('/', function () {
    return Inertia::render('Home');
})->name('home');

Route::get('/about', function () {
    return Inertia::render('About');
})->name('about');

Route::get('/team', function () {
    return Inertia::render('Team');
})->name('team');

// Gallery Page
Route::get('/gallery', function () {
    return Inertia::render('Gallery');
})->name('gallery');
// Contact Page
Route::get('/contact', function () {
    return Inertia::render('Contact');
})->name('contact');

// All Services Page
Route::get('/services', function () {
    return Inertia::render('Services');
})->name('services.index');

// Shop Page
Route::get('/shop', function () {
    return Inertia::render('Shop');
})->name('shop.index');

// Product Category Page
Route::get('/shop/category/{slug}', function ($slug) {
    return Inertia::render('ShopCategory', [
        'slug' => $slug,
    ]);
})->name('shop.category');

// Individual Service Details
Route::get('/services/{slug}', function ($slug) {
    return Inertia::render('Service', [
        'slug' => $slug,
    ]);
})->name('services.show');

// Customer Dashboard
Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

// Profile Routes
Route::middleware('auth')->group(function () {

    Route::get('/profile', [ProfileController::class, 'edit'])
        ->name('profile.edit');

    Route::patch('/profile', [ProfileController::class, 'update'])
        ->name('profile.update');

    Route::delete('/profile', [ProfileController::class, 'destroy'])
        ->name('profile.destroy');

});

// Authentication Routes
require __DIR__.'/auth.php';
