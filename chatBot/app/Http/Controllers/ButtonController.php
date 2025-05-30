<?php

namespace App\Http\Controllers;

use App\Http\Requests\Faq\GetChildrenRequest;
use App\Http\Requests\Faq\GetMenusRequest;
use App\Http\Requests\Button\StoreButtonRequest;
use App\Http\Requests\Button\UpdateButtonRequest;
use App\Models\Button;
use Illuminate\Http\JsonResponse;

class ButtonController extends Controller
{

    /**
     * @return JsonResponse
     */
    public function getMenus(GetMenusRequest $request): JsonResponse
    {
        $locale = $request->get('locale', 'uk');

        $rootButtons = Button::whereNull('parent_id')->get();

        $localizedButtons['buttons'] = $rootButtons->map(function ($button) use ($locale) {
            return [
                'id' => $button->id,
                'name' => $locale === 'uk' ? $button->ua_title : $button->en_title,
                'description' => $locale === 'uk' ? $button->ua_description : $button->en_description,
                'url' => $button->url,
            ];
        });

        return response()->json($localizedButtons);
    }

    public function getChildren(GetChildrenRequest $request, Button $button): JsonResponse
    {
        $locale = $request->get('locale', 'uk');

        $children['buttons'] = $button->children->map(function ($child) use ($locale) {
            return [
                'id' => $child->id,
                'name' => $locale === 'uk' ? $child->ua_title : $child->en_title,
                'description' => $locale === 'uk' ? $child->ua_description : $child->en_description,
                'url' => $child->url,
            ];
        });
        $children['parent_id'] = $button->parent_id;

        return response()->json($children);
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
        return response()->json($button->load('children'));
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
