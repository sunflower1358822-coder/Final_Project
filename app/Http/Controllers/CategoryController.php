<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Category;
class CategoryController extends Controller
{
    public function categorylist(){
        $category = Category::all();
        return inertia::render('Backend/Categories',['categories'=> $category]);
    }
    public function addcategory(){
        return inertia::render('Backend/AddCategory');
    }

    public function storecategory(Request $request){
        $validated = $request->validate([
            'name'=>'required|string|max:255',
            'image'=>'required|image|mimes:jpeg,png,jpg,gif,svg|max:2048',
            'slug'=>'required|string|max:255',
        ]);
        Category::create ([
            'name'=>$validated['name'],
            'image'=>$request->file('image')->store('categories', 'public'),
            'slug'=>$validated['slug'],
        ]);

        return redirect()->route('categorylist')->with('sucess', 'Category add successfully');
    }
    public function editcategory($id){
        $category = Category::findOrFail($id);
        return Inertia::render('Backend/EidtCategory', ['category' => $category]);
    }
    public function updatecategory(Request $request, $id){
        $category = Category::findOrFail($id);
        $validated = $request->validate([
            'name'=>'required|string|max:255',
            'image'=>'nullable|image|mimes:jpeg,png,jpg,gif,svg|max:2048',
            'slug'=>'required|string|max:255'
        ]);
        $category->update([
            'name'=>$validated['name'],
            'image'=>$request->hasFile('image') ? $request->file('image')->store('categories', 'public'): $category->image,
            'slug'=>$validated['slug']

        ]);
        return redirect()->route('categorylist')->with('success', 'Category Updated successfully');
    }
    public function deletecategory($id){
        $category = Category::findOrFail($id);
        $category->delete();
        return redirect()->route('categorylist')->with('success', 'Category deleted sucessfully.');



    }

}
