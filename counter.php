<?php
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
header('X-Content-Type-Options: nosniff');

$countFile = __DIR__ . '/visits_count.txt';
$logFile = __DIR__ . '/visits_ips.json';
$secret = (string)(getenv('NEHRA_COUNTER_SECRET') ?: '');
$configFile = __DIR__ . '/config.php';
if (is_file($configFile)) {
    $cfg = require $configFile;
    if (is_array($cfg)) $secret = (string)($cfg['counter_secret'] ?? $secret);
}
// Persist a random private secret when hosting environment variables are unavailable.
if ($secret === '') {
    $secretFile = __DIR__ . '/.counter_secret';
    if (is_file($secretFile)) $secret = trim((string)@file_get_contents($secretFile));
    if ($secret === '') {
        try { $secret = bin2hex(random_bytes(32)); } catch (Throwable $e) { $secret = hash('sha256', uniqid('', true) . microtime(true)); }
        @file_put_contents($secretFile, $secret, LOCK_EX);
        @chmod($secretFile, 0600);
    }
}

$fp = @fopen($countFile, 'c+');
if (!$fp) { http_response_code(503); echo json_encode(['count' => 0, 'error' => 'Storage unavailable']); exit; }
if (!flock($fp, LOCK_EX)) { fclose($fp); http_response_code(503); echo json_encode(['count' => 0, 'error' => 'Storage unavailable']); exit; }
rewind($fp);
$count = max(0, (int)trim((string)stream_get_contents($fp)));
$isHit = isset($_GET['hit']) && $_GET['hit'] === '1';
$ua = (string)($_SERVER['HTTP_USER_AGENT'] ?? '');
$isBot = ($ua === '' || preg_match('/bot|crawl|spider|slurp|curl|wget|python|headless|monitor|lighthouse/i', $ua));
if ($isHit && !$isBot) {
    // Do not trust X-Forwarded-For / CF-Connecting-IP unless a trusted proxy is configured.
    $ip = (string)($_SERVER['REMOTE_ADDR'] ?? 'unknown');
    $hash = hash_hmac('sha256', $ip, $secret);
    $now = time();
    $ips = [];
    $raw = @file_get_contents($logFile);
    $decoded = json_decode($raw === false ? '' : $raw, true);
    if (is_array($decoded)) {
        foreach ($decoded as $key => $ts) if (($now - (int)$ts) < 86400) $ips[$key] = (int)$ts;
    }
    if (!isset($ips[$hash])) {
        $count++;
        $ips[$hash] = $now;
        rewind($fp); ftruncate($fp, 0); fwrite($fp, (string)$count); fflush($fp);
        $tmp = $logFile . '.tmp';
        if (@file_put_contents($tmp, json_encode($ips), LOCK_EX) !== false) @rename($tmp, $logFile);
    }
}
flock($fp, LOCK_UN); fclose($fp);
echo json_encode(['count' => $count]);
