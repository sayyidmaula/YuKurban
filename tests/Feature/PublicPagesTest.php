<?php

use App\Models\ContactMessage;

test('public pages are accessible to guests', function () {
    $this->get('/')->assertStatus(200);
    $this->get('/faq')->assertStatus(200);
    $this->get('/ketentuan')->assertStatus(200);
    $this->get('/hubungi')->assertStatus(200);
});

test('guest can submit contact form', function () {
    $response = $this->post('/hubungi', [
        'name' => 'Fulan',
        'email' => 'fulan@example.com',
        'message' => 'Pertanyaan mengenai pembagian daging kurban.',
    ]);

    $response->assertSessionHas('success');
    $this->assertDatabaseHas('contact_messages', [
        'name' => 'Fulan',
        'email' => 'fulan@example.com',
        'status' => 'baru',
    ]);
});

test('pwa manifest and service worker are served from root with manifest link in head', function () {
    $this->get('/')
        ->assertStatus(200)
        ->assertSee('<link rel="icon" href="/favicon.ico" sizes="any">', false)
        ->assertSee('<link rel="manifest" href="/manifest.webmanifest">', false);

    $this->get('/manifest.webmanifest')
        ->assertStatus(200)
        ->assertHeader('Content-Type', 'application/manifest+json; charset=utf-8')
        ->assertJson([
            'name' => 'YuKurban',
            'short_name' => 'YuKurban',
            'start_url' => '/beranda',
            'scope' => '/',
            'display' => 'standalone',
        ]);

    $this->get('/sw.js')
        ->assertStatus(200)
        ->assertHeader('Service-Worker-Allowed', '/');
});

