<?php
declare(strict_types=1);
declare(ticks=1);

namespace App\Services\Auth\Classes;

use App\Models\User;
use App\Services\Auth\Interfaces\AuthServiceInterface;
use Illuminate\Auth\Events\Registered;
use Illuminate\Support\Arr;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;


class AuthService implements AuthServiceInterface
{
    /**
     * @param array $request
     * @return bool
     */
    public function checkUserPassword(array $request): bool
    {
        $user = User::where('email', $request['email'])->first();

        return Hash::check($request['password'], $user->password);
    }

    /**
     * @param array $request
     * @return array
     */
    public function login(array $request): array
    {
        $user = User::where('email', $request['email'])->first();

        $user->last_login = now();
        $user->save();

        $user->tokens()->where('name', 'web')->delete();

        $expiration = now()->addDay();
        if (Arr::get($request, 'remember', false)) {
            $expiration = now()->addYear();
        }

        return [
            'id' => $user->id,
            'token' => $user->createToken('web', ['*'], $expiration)->plainTextToken,
        ];
    }
}
