<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Publication\StoreRequest;
use App\Http\Requests\Publication\UpdateRequest;
use App\Models\Button;
use App\Models\Work;
use Illuminate\Http\Request;

class PublicationController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $faqs = Button::orderBy('id', 'desc')->paginate();

        return view(
            'publication.table',
            [
                'totalPublications' => $faqs->total(),
                'faqs' => $faqs,
            ]
        );
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return view('publication.create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreRequest $request)
    {
        $data = $request->validated();

        Button::create([
            'ua_title' => $data['ua_title'],
            'en_title' => $data['en_title'],
            'ua_description' => $data['ua_description'] ?? null,
            'en_description' => $data['en_description'] ?? null,
            'url' => $data['url'] ?? null,
            'parent_id' => $data['parent_id'] ?? null,
        ]);

        return redirect()->route('admin.pubs.index')->with('success', 'Публікація успішно створена!');
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Button $pub)
    {
        return view('publication.edit', compact('pub'));
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateRequest $request, Button $pub)
    {
        $pub->update($request->validated());

        return redirect()->route('admin.pubs.index')->with('success', 'Публікація успішно оновлена!');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Button $pub)
    {
        $pub->delete();
        return redirect()->route('admin.pubs.index')->with('success', 'Публікація успішно видалена!');
    }
}
