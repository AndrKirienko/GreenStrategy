<?php

namespace App\Http\Controllers\HandBook;

use App\Enums\TagEnum;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;

class TagEnumController extends Controller
{
    /**
     * @return \Illuminate\Http\JsonResponse
     */
    public function index(): JsonResponse
    {
        return response()->json(TagEnum::getCases());
    }
}
