<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', fn () => Inertia::render('Home'))->name('home');
Route::get('/explorer', fn () => Inertia::render('dashboard'))->name('explorer');
Route::redirect('/dashboard', '/explorer')->name('dashboard');
Route::get('/story', fn () => Inertia::render('StoryPage'))->name('story');
Route::get('/dinogallery', fn () => Inertia::render('DinoGallery'))->name('dinogallery');

Route::get('/lab', fn () => Inertia::render('DiscoveryLab', ['aiEnabled' => app()->environment('local') && config('jurassify.ai.enabled') && filled(config('jurassify.ai.key')) && filled(config('jurassify.ai.model'))]))->name('lab');
Route::post('/lab/ask', \App\Http\Controllers\DiscoveryLabController::class)->middleware('throttle:5,1')->name('lab.ask');

Route::get('/timeline', fn () => Inertia::render('GeologicalTimeline'))->name('timeline');
Route::get('/atlas', fn () => Inertia::render('DiscoveryAtlas'))->name('atlas');
Route::get('/creatures/{id}', fn ($id) => Inertia::render('CreatureProfile', ['id' => $id]))->whereNumber('id')->name('creature');

// Old bookmarks remain useful; no account mutation routes are registered.
foreach (['login', 'register', 'forgot-password', 'confirm-password', 'verify-email'] as $path) {
    Route::get('/'.$path, fn () => redirect('/'));
}
Route::get('/reset-password/{token}', fn () => redirect('/'));
Route::get('/profile', fn () => redirect('/explorer'));
Route::get('/settings/{section?}', fn () => redirect('/explorer'));
