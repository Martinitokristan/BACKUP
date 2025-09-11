<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| is assigned the "api" middleware group. Enjoy building your API!
|
*/

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});

// this route for profile submission
Route::post('/submit', [ProfileController::class, 'store']);

Route::get('/profilelist', [ProfileController::class, 'index']);

Route::fallback(function () {
    return response()->json(['message' => 'Not Found'], 404);
});


// Remove the profiles index route since we don't want to list profiles
 //Route::get('/profilelist', [ProfileController::class, 'index']);
