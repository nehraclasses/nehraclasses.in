<?php
// Nehra Classes® — Accurate Unique Visitor Counter (Starts from 0)
// Upload this file alongside index.html on InfinityFree
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');

$countFile = __DIR__ . '/visits_count.txt';
$logFile   = __DIR__ . '/visits_ips.json';

// Initialize count file at 0 if it does not exist
if (!file_exists($countFile)) {
    @file_put_contents($countFile, "0", LOCK_EX);
}

$fp = @fopen($countFile, 'c+');
if (!$fp) {
    echo json_encode(['count' => 0, 'error' => 'Storage unavailable']);
    exit;
}

flock($fp, LOCK_EX);
$raw = stream_get_contents($fp);
$count = max(0, (int)trim($raw));

$isHit = isset($_GET['hit']) && $_GET['hit'] === '1';
$ua = $_SERVER['HTTP_USER_AGENT'] ?? '';
$isBot = ($ua === '' || preg_match('/bot|crawl|spider|slurp|curl|wget|python|headless|monitor|lighthouse/i', $ua));

if ($isHit && !$isBot) {
    $ip = $_SERVER['HTTP_CF_CONNECTING_IP']
        ?? $_SERVER['HTTP_X_FORWARDED_FOR']
        ?? $_SERVER['REMOTE_ADDR']
        ?? 'unknown';
    $ip = trim(explode(',', $ip)[0]);
    $ipHash = hash('sha256', $ip . '_nehra_salt_2026');

    $now = time();
    $daySeconds = 86400;
    $ips = [];

    if (file_exists($logFile)) {
        $decoded = json_decode((string)@file_get_contents($logFile), true);
        if (is_array($decoded)) {
            foreach ($decoded as $k => $ts) {
                if (($now - (int)$ts) < $daySeconds) {
                    $ips[$k] = (int)$ts;
                }
            }
        }
    }

    // Count only 1 visit per unique IP per 24 hours
    if (!isset($ips[$ipHash])) {
        $count++;
        $ips[$ipHash] = $now;
        ftruncate($fp, 0);
        rewind($fp);
        fwrite($fp, (string)$count);
        fflush($fp);
        @file_put_contents($logFile, json_encode($ips), LOCK_EX);
    }
}

flock($fp, LOCK_UN);
fclose($fp);

echo json_encode(['count' => $count]);
