<?php

namespace App\Http\Controllers;

use App\Http\Requests\Auth\LoginRequest;
use App\Services\Auth\Interfaces\AuthServiceInterface;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Auth;

class AuthController extends Controller
{
    /**
     * @param AuthServiceInterface $authService
     */
    public function __construct(
        public readonly AuthServiceInterface $authService
    )
    {

    }

    /**
     * @param LoginRequest $request
     * @return JsonResponse
     */
    public function login(LoginRequest $request): JsonResponse
    {
        if ($this->authService->checkUserPassword($request->validated())) {
            return response()->json(
                $this->authService->login($request->validated()),
                202
            );
        }

        return response()->json([
            'status' => 'error',
            'message' => 'incorrect password'
        ], 401);
    }

    /**
     * @return JsonResponse
     */
    public function logout(): JsonResponse
    {
        Auth::user()?->currentAccessToken()->delete();

        return response()->json("Logged out",200);
    }
}
