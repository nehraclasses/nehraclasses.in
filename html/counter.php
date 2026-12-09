<?php
header('Content-Type: application/json');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');

$file = __DIR__ . '/visits.txt';
$startCount = 0; // आप चाहें तो यहाँ से अपनी पसंद का शुरुआती नंबर रख सकते हैं (जैसे 0 या 1024)

if (!file_exists($file)) {
    file_put_contents($file, (string)$startCount);
}

$fp = fopen($file, 'c+');
if (flock($fp, LOCK_EX)) {
    $count = (int)trim(stream_get_contents($fp));
    if ($count < $startCount) {
        $count = $startCount;
    }
    // सिर्फ नया visit होने पर ही +1 बढ़ाएँ (?hit=1)
    if (isset($_GET['hit']) && $_GET['hit'] === '1') {
        $count++;
        ftruncate($fp, 0);
        rewind($fp);
        fwrite($fp, (string)$count);
        fflush($fp);
    }
    flock($fp, LOCK_UN);
}
fclose($fp);

echo json_encode(['count' => $count]);