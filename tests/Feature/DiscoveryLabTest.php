<?php
namespace Tests\Feature;
use Tests\TestCase;
class DiscoveryLabTest extends TestCase
{
    public function test_ai_is_disabled_outside_local_environment(): void
    {
        config(['jurassify.ai.enabled'=>true, 'jurassify.ai.key'=>'fake-test-key', 'jurassify.ai.model'=>'fake-model']);
        \Illuminate\Support\Facades\Http::fake();
        $this->postJson('/lab/ask', ['id'=>1,'question'=>'What is its length?'])->assertStatus(503);
        \Illuminate\Support\Facades\Http::assertNothingSent();
    }
}
