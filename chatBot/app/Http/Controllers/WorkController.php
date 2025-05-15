<?php

namespace App\Http\Controllers;

use App\Http\Requests\Work\FindWorksRequest;
use App\Http\Requests\Work\StoreWorkRequest;
use App\Http\Requests\Work\UpdateWorkRequest;
use App\Models\Work;
use App\Services\Work\Interfaces\WorkServiceInterface;

class WorkController extends Controller
{
    public function __construct(
        public readonly WorkServiceInterface $workService
    )
    {

    }

    /**
     * Display a listing of the resource.
     */
    public function index(FindWorksRequest $request)
    {
        return response()->json(
            $this->workService->showWorks($request->validated())
        );
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreWorkRequest $request)
    {
        return response()->json(
            $this->workService->createWork($request->validated())
        );
    }

    /**
     * Display the specified resource.
     */
    public function show(Work $work)
    {
        return response()->json($work);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateWorkRequest $request, Work $work)
    {
        return response()->json(
            $this->workService->updateWork($work ,$request->validated())
        );
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Work $work)
    {
        $work->delete();
        return response("Work deleted successfully");
    }
}
