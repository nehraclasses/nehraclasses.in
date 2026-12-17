<?php
// Nehra Classes® — InfinityFree Compatible Gemini AI Proxy (Grounded on Nehra Classes DB)
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');

// >>> यहाँ अपनी Google Gemini API Key पेस्ट करें <<<
$GEMINI_API_KEY = trim('YOUR_GEMINI_API_KEY_HERE');

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    echo json_encode([
        'ok' => true,
        'status' => 'ai.php is reachable on InfinityFree',
        'curl_enabled' => function_exists('curl_init'),
        'key_configured' => ($GEMINI_API_KEY !== '' && $GEMINI_API_KEY !== 'YOUR_GEMINI_API_KEY_HERE')
    ]);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
    exit;
}

if ($GEMINI_API_KEY === '' || $GEMINI_API_KEY === 'YOUR_GEMINI_API_KEY_HERE') {
    http_response_code(503);
    echo json_encode(['ok' => false, 'error' => 'API key missing in ai.php']);
    exit;
}

$input   = json_decode((string)file_get_contents('php://input'), true);
$prompt  = trim((string)($input['prompt'] ?? ''));
$context = trim((string)($input['context'] ?? ''));

if ($prompt === '' || mb_strlen($prompt) > 1500) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Invalid prompt']);
    exit;
}

// Rate limit: max 12 live AI calls per IP per 60 seconds
$rateFile = __DIR__ . '/ai_ratelimit.json';
$ip = $_SERVER['HTTP_CF_CONNECTING_IP'] ?? $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$ipHash = hash('sha256', $ip . '_nehra_ai');
$now = time();
$rates = [];

if (file_exists($rateFile)) {
    $decoded = json_decode((string)@file_get_contents($rateFile), true);
    if (is_array($decoded)) {
        foreach ($decoded as $k => $timestamps) {
            $recent = array_values(array_filter((array)$timestamps, function ($t) use ($now) {
                return ($now - (int)$t) < 60;
            }));
            if (!empty($recent)) {
                $rates[$k] = $recent;
            }
        }
    }
}
if (isset($rates[$ipHash]) && count($rates[$ipHash]) >= 12) {
    http_response_code(429);
    echo json_encode(['ok' => false, 'error' => 'Too many requests. Please wait a minute.']);
    exit;
}
$rates[$ipHash][] = $now;
@file_put_contents($rateFile, json_encode($rates), LOCK_EX);

$systemPrompt = "You are the official AI Study Assistant for Nehra Classes® (founded by Vikas Nehra, M.Tech, B.Tech). "
    . "Always prioritize the official Nehra Classes database facts provided below when answering questions about courses, links, schedules, founder, or policies. "
    . "For general Linux, Networking, Cloud, and DevOps technical questions, give concise, accurate, practical answers with real commands. "
    . "Reply in the same language (Hindi, Hinglish, or English) the user uses.\n\n"
    . mb_substr($context, 0, 3500);

$payload = json_encode([
    'systemInstruction' => ['parts' => [['text' => $systemPrompt]]],
    'contents' => [['role' => 'user', 'parts' => [['text' => $prompt]]]],
    'generationConfig' => ['temperature' => 0.4, 'maxOutputTokens' => 700]
]);

$models = ['gemini-2.5-flash', 'gemini-3.5-flash-lite'];
$replyText = '';
$debugErr = '';

foreach ($models as $model) {
    $url = 'https://generativelanguage.googleapis.com/v1beta/models/' . $model . ':generateContent?key=' . urlencode($GEMINI_API_KEY);
    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_POST => true,
        CURLOPT_HTTPHEADER => ['Content-Type: application/json'],
        CURLOPT_POSTFIELDS => $payload,
        CURLOPT_TIMEOUT => 25,
        CURLOPT_SSL_VERIFYPEER => false,
        CURLOPT_SSL_VERIFYHOST => 0
    ]);
    $response = curl_exec($ch);
    $httpCode = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $curlErr  = curl_error($ch);
    curl_close($ch);

    if ($response !== false && $httpCode === 200) {
        $data = json_decode($response, true);
        $txt = $data['candidates'][0]['content']['parts'][0]['text'] ?? '';
        if (trim($txt) !== '') {
            $replyText = trim($txt);
            break;
        }
    } else {
        $debugErr = "HTTP $httpCode $curlErr";
    }
}

if ($replyText === '') {
    http_response_code(502);
    echo json_encode(['ok' => false, 'error' => 'Gemini failed: ' . $debugErr]);
    exit;
}

echo json_encode(['ok' => true, 'reply' => $replyText]);
