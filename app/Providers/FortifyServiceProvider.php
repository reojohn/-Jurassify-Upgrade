<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;
use Laravel\Fortify\Fortify;

class FortifyServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        // Keep legacy account data and package installed, but expose no Fortify endpoints.
        Fortify::ignoreRoutes();
    }
}
