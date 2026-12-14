<?php
/**
 * Contact form endpoint for www.pioneersint.com.
 * Receives the form as JSON and emails it to the company inbox.
 * A copy of every message is also appended to a CSV file outside public_html,
 * so nothing is lost if an email does not arrive.
 */

declare(strict_types=1);

const TO_EMAIL   = 'info@pioneersint.com';
const FROM_EMAIL = 'info@pioneersint.com';
const FROM_NAME  = 'Pioneers Website';
const MAX_PER_HOUR = 5; // per visitor IP

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function respond(int $code, array $body): void
{
    http_response_code($code);
    echo json_encode($body, JSON_UNESCAPED_UNICODE);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    respond(405, ['ok' => false, 'error' => 'method_not_allowed']);
}

$raw = file_get_contents('php://input', false, null, 0, 20000);
$in = json_decode($raw ?: '', true);
if (!is_array($in)) {
    $in = $_POST; // also accept a normal form post
}

/** Trim, drop control characters and cap the length. */
function clean($value, int $max): string
{
    $value = is_string($value) ? $value : '';
    $value = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $value) ?? '';
    $value = trim($value);
    return mb_substr($value, 0, $max, 'UTF-8');
}

// Spam trap: real visitors never see or fill this field.
if (clean($in['website'] ?? '', 200) !== '') {
    respond(200, ['ok' => true]);
}

$name    = clean($in['name'] ?? '', 120);
$email   = clean($in['email'] ?? '', 160);
$phone   = clean($in['phone'] ?? '', 40);
$company = clean($in['company'] ?? '', 160);
$service = clean($in['service_interest'] ?? '', 160);
$message = clean($in['message'] ?? '', 5000);
$lang    = clean($in['lang'] ?? 'en', 5) === 'ar' ? 'ar' : 'en';

// Header-injection guard for values used in mail headers.
foreach ([$name, $email] as $v) {
    if (preg_match('/[\r\n]/', $v)) {
        respond(400, ['ok' => false, 'error' => 'invalid_input']);
    }
}

if ($name === '' || $message === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(422, ['ok' => false, 'error' => 'missing_or_invalid_fields']);
}

// Simple per-IP rate limit.
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rateFile = sys_get_temp_dir() . '/pioneers_contact_' . hash('sha256', $ip);
$now = time();
$hits = [];
if (is_file($rateFile)) {
    $hits = array_filter(
        array_map('intval', explode(',', (string) file_get_contents($rateFile))),
        fn($t) => $t > $now - 3600
    );
}
if (count($hits) >= MAX_PER_HOUR) {
    respond(429, ['ok' => false, 'error' => 'too_many_requests']);
}
$hits[] = $now;
@file_put_contents($rateFile, implode(',', $hits), LOCK_EX);

// Keep a copy outside the public web folder.
$logFile = dirname(__DIR__) . '/contact-submissions.csv';
$fh = @fopen($logFile, 'a');
if ($fh) {
    if (flock($fh, LOCK_EX)) {
        if (filesize($logFile) === 0) {
            fputcsv($fh, ['date', 'name', 'email', 'phone', 'company', 'service', 'message', 'language', 'ip']);
        }
        fputcsv($fh, [date('c'), $name, $email, $phone, $company, $service, $message, $lang, $ip]);
        flock($fh, LOCK_UN);
    }
    fclose($fh);
}

$subject = 'New website enquiry: ' . $name . ($service !== '' ? ' — ' . $service : '');
$lines = [
    'A new message was sent from the contact form on www.pioneersint.com',
    '',
    'Name:     ' . $name,
    'Email:    ' . $email,
    'Phone:    ' . ($phone !== '' ? $phone : '-'),
    'Company:  ' . ($company !== '' ? $company : '-'),
    'Service:  ' . ($service !== '' ? $service : '-'),
    'Language: ' . ($lang === 'ar' ? 'Arabic' : 'English'),
    '',
    'Message:',
    $message,
    '',
    '---',
    'Sent ' . date('Y-m-d H:i') . ' (server time) from IP ' . $ip,
    'Reply to this email to answer the sender directly.',
];
$body = implode("\r\n", $lines);

$encodedSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';
$encodedFrom    = '=?UTF-8?B?' . base64_encode(FROM_NAME) . '?=';
$encodedName    = '=?UTF-8?B?' . base64_encode($name) . '?=';

$headers = [
    'From: ' . $encodedFrom . ' <' . FROM_EMAIL . '>',
    'Reply-To: ' . $encodedName . ' <' . $email . '>',
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
    'X-Mailer: PHP/' . PHP_VERSION,
];

$sent = @mail(TO_EMAIL, $encodedSubject, $body, implode("\r\n", $headers), '-f' . FROM_EMAIL);

if (!$sent) {
    respond(500, ['ok' => false, 'error' => 'mail_failed']);
}

respond(200, ['ok' => true]);
