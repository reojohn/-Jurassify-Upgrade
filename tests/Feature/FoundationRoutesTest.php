<?php
namespace Tests\Feature;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;
class FoundationRoutesTest extends TestCase
{
    public function test_public_pages_resolve(): void
    {
        $this->withoutVite();
        foreach (['/' => 'Home', '/story' => 'StoryPage', '/dinogallery' => 'DinoGallery', '/explorer' => 'dashboard', '/timeline' => 'GeologicalTimeline', '/atlas' => 'DiscoveryAtlas', '/lab' => 'DiscoveryLab', '/creatures/1' => 'CreatureProfile'] as $url => $component) {
            $this->get($url)->assertOk()->assertInertia(fn (Assert $page) => $page->component($component)->missing('auth'));
        }
    }
    public function test_account_bookmarks_redirect(): void
    {
        foreach (['/login','/register','/forgot-password'] as $path) $this->get($path)->assertRedirect('/');
        $this->get('/settings/profile')->assertRedirect('/explorer');
    }
    public function test_old_account_mutations_are_unavailable(): void
    {
        foreach (['/login','/register','/forgot-password'] as $path) $this->postJson($path, [])->assertStatus(405);
        $this->postJson('/logout')->assertNotFound();
        $this->postJson('/mock-login')->assertNotFound();
        $this->get('/test-db')->assertNotFound();
        $this->patchJson('/settings/profile')->assertStatus(405);
        $this->assertGuest();
    }
}
