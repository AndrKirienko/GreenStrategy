<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Work\AdminIndexRequest;
use App\Http\Requests\Work\AdminStoreRequest;
use App\Http\Requests\Work\AdminUpdateRequest;
use App\Models\Work;
use Illuminate\Http\Request;

class WorkController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(AdminIndexRequest $request)
    {
        $works = Work::
            when($request->has('search'), function ($query) use ($request) {
                $query->whereLike('ua_name', '%' . $request->input('search') . '%')
                      ->orWhereLike('ua_description', '%' . $request->input('search') . '%');
            })
            ->when($request->has('tag'), function ($query) use ($request) {
                $query->where('tag', $request->input('tag'));
            })
            ->orderBy('id', 'desc')
            ->paginate();

        return view('work.table', [
            'totalPublications' => $works->total(),
            'works' => $works,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return view('work.create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(AdminStoreRequest $request)
    {
        Work::create([
            'tag' => $request->input('tag'),
            'ua_name' => $request->input('ua_name'),
            'ua_description' => $request->input('ua_description'),
            'en_name' => $request->input('en_name'),
            'en_description' => $request->input('en_description'),
            'url' => $request->input('url'),
        ]);

        return redirect()->route('admin.work.index')->with('success', 'Публікацію успішно створено!');
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Work $work)
    {
        return view('work.edit', [
            'work' => $work,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(AdminUpdateRequest $request, Work $work)
    {
        $work->update($request->validated());
        return redirect()->route('admin.work.index')->with('success', 'Публікацію успішно оновлено!');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Work $work)
    {
        $work->delete();
        return redirect()->route('admin.work.index')->with('success', 'Публикацию успішно видалена!');
    }
}
