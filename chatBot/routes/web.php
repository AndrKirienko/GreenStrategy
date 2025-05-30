<?php

use App\Models\Button;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;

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

Route::get('/', function () {
    return view('welcome');
});

Route::get('/admin', function () {return view('landing.signIn');})->name('admin.signin');
Route::middleware('auth')->group(function () {

});

Route::get('/admin/pubs', function () {
    $buttons = Button::all();
    return view('landing.publications', compact('buttons'));
})->name('admin.publications');

Route::get('/admin/pubs/edit', function () {
    return view('landing.newPublication');
})->name('admin.publications.create');

Auth::routes();

Route::get('/home', [App\Http\Controllers\HomeController::class, 'index'])->name('home');
