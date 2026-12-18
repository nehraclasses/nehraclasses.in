<?php
// Copy to config.php on the server. Never commit config.php or real API keys.
return [
    'gemini_api_key' => 'PASTE_YOUR_GEMINI_API_KEY_HERE',
    // Use a long random secret (32+ bytes) distinct from the API key.
    'rate_limit_secret' => 'REPLACE_WITH_A_LONG_RANDOM_SECRET',
    'counter_secret' => 'REPLACE_WITH_ANOTHER_LONG_RANDOM_SECRET'
];
