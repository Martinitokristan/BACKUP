<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ProfileController;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/

// Profile list page
Route::get('/profilelist', function () {
    return view('profilelist');
});

Route::get('/submitform', function () {
    return view('submitform');
});

// SPA catch-all route (must be last)
Route::get('/{any?}', function () {
    return view('welcome');
})->where('any', '^(?!api).*$');
