<?php
declare(strict_types=1);
declare(ticks=1);

namespace App\Services\Auth\Interfaces;

use App\Models\User;

interface AuthServiceInterface
{
    /**
     * @param array $request
     * @return bool
     */
    public function checkUserPassword(array $request): bool;

    /**
     * @param array $request
     * @return array
     */
    public function login(array $request): array;
}
