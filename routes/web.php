<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\IndexController;
use App\Http\Controllers\CategoryController;
// Route::get('/', function () {
//     return view('welcome');
// });

Route::get('/',[IndexController::class, "index"])->name('index');


//Category Admin

Route::get('/admin/addcategory', [CategoryController::class, "addcategory"])->name('addcategory');
Route::get('/admin/categorylist',[CategoryController::class, 'categorylist'])->name('categorylist');
Route::post('/admin/storecategory',[CategoryController::class, "storecategory"])->name('storecategory');
Route::get('/admin/editcategory/{id}', [CategoryController::class, "editcategory"])->name("editcategory");
Route::post('/admin/updatecategory/{id}', [CategoryController::class, "updatecategory"])->name("updatecategory");
Route::delete('/admin/deletecategory/{id}', [CategoryController:: class, "deletecategory"])->name("deletecategory");