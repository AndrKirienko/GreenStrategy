<?php

namespace App\Http\Controllers;

use App\Http\Requests\Menu\StoreButtonRequest;
use App\Http\Requests\Menu\UpdateButtonRequest;
use App\Models\Button;
use Illuminate\Http\JsonResponse;

class ButtonController extends Controller
{

    /**
     * @return JsonResponse
     */
    public function getMenus(): JsonResponse
    {
        $rootButtons = Button::whereNull('parent_id')->with('children')->get();

        return response()->json($rootButtons);
    }

    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        //
    }

    /**

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreButtonRequest $request)
    {
        $button = Button::create($request->validated());
        return response()->json($button);
    }

    /**
     * Display the specified resource.
     */
    public function show(Button $button)
    {
        return response()->json($button);
    }


    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateButtonRequest $request, Button $button)
    {
        $button->update($request->validated());
        return response()->json($button->refresh());
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Button $button)
    {
        $button->delete();
        return response("Button deleted successfully");
    }
}
