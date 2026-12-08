<?php

return [
    'base_url' => env('AI_BASE_URL', 'https://router.ariaseta.com/v1'),
    'api_key' => env('DEEPSEEK_KEY', ''),
    'default_model' => env('AI_MODEL', 'deepseek-flash'),
    'verify_ssl' => env('AI_VERIFY_SSL'),
    'models' => [
        'deepseek-flash' => 'deepseek-flash',
        'deepseek-v4-flash' => 'deepseek-v4-flash',
        'deepseek-v4.1-flash-1017' => 'deepseek-v4.1-flash-1017',
        'deepseek-v4.1-flash:fast' => 'deepseek-v4.1-flash:fast',
        'deepseek-v4.1-flash:night' => 'deepseek-v4.1-flash:night',
    ],
];
