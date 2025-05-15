<?php

namespace App\Providers;

use App\Services\Auth\Classes\AuthService;
use App\Services\Auth\Interfaces\AuthServiceInterface;
use App\Services\Work\Classes\WorkService;
use App\Services\Work\Interfaces\WorkServiceInterface;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     *
     * @return void
     */
    public function register()
    {
        $this->app->bind(AuthServiceInterface::class, AuthService::class);
        $this->app->bind(WorkServiceInterface::class, WorkService::class);
    }

    /**
     * Bootstrap any application services.
     *
     * @return void
     */
    public function boot()
    {
        //
    }
}
