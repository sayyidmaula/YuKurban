<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Third Party Services
    |--------------------------------------------------------------------------
    |
    | This file is for storing the credentials for third party services such
    | as Resend, Postmark, AWS, and more. This file provides the de facto
    | location for this type of information, allowing packages to have
    | a conventional file to locate the various service credentials.
    |
    */

    'postmark' => [
        'key' => env('POSTMARK_API_KEY'),
    ],

    'resend' => [
        'key' => env('RESEND_API_KEY'),
    ],

    'ses' => [
        'key' => env('AWS_ACCESS_KEY_ID'),
        'secret' => env('AWS_SECRET_ACCESS_KEY'),
        'region' => env('AWS_DEFAULT_REGION', 'us-east-1'),
    ],

    'slack' => [
        'notifications' => [
            'bot_user_oauth_token' => env('SLACK_BOT_USER_OAUTH_TOKEN'),
            'channel' => env('SLACK_BOT_USER_DEFAULT_CHANNEL'),
        ],
    ],

    'neon' => [
        'database_url' => env('DATABASE_URL'),
        'database_url_unpooled' => env('DATABASE_URL_UNPOOLED'),
        'branch' => env('NEON_BRANCH'),
        'branch_id' => env('NEON_BRANCH_ID'),
        'auth_base_url' => env('NEON_AUTH_BASE_URL'),
        'auth_jwks_url' => env('NEON_AUTH_JWKS_URL'),
        'realtime_url' => env('NEON_REALTIME_URL'),
        'realtime_secret' => env('NEON_REALTIME_SECRET'),
        'function_hello_url' => env('NEON_FUNCTION_HELLO_URL', 'https://br-cool-dew-biwi7axg-hello.compute.c-5.ap-southeast-1.aws.neon.tech/'),
    ],

];
