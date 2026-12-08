<?php
namespace Tests\Feature;
use Tests\TestCase;
use Inertia\Testing\AssertableInertia as Assert;
class DashboardTest extends TestCase
{
    public function test_guest_can_open_explorer(): void
    {
        $this->withoutVite();
        $this->get('/explorer')->assertOk()->assertInertia(fn (Assert $page) => $page->component('dashboard')->missing('auth'));
        $this->get('/dashboard')->assertRedirect('/explorer');
    }
}
