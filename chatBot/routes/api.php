<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\ButtonController;
use App\Http\Controllers\WorkController;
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

Route::post('/login', [AuthController::class, 'login'])->name('login');
Route::post('/logout', [AuthController::class, 'logout'])->name('logout');

Route::get('/menu', [ButtonController::class, 'getMenus'])->name('getMenus');

Route::group(['middleware' => 'auth:sanctum', 'as' => 'api.'], function () {
    Route::resource('works', WorkController::class)->except(['create', 'edit']);
    Route::resource('buttons', ButtonController::class)->except(['create', 'edit']);
});

