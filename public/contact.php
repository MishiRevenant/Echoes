<?php
/**
 * contact.php — Echoes of the Andes LATAM · Contact Form Backend
 * ---------------------------------------------------------------
 * Compatible with Hostinger Apache + PHP 7.4+ (Static Export).
 * Accepts POST in application/json, multipart/form-data, or
 * application/x-www-form-urlencoded and always returns JSON:
 *   { "success": true|false, "message": "..." }
 *
 * CRITICAL HOSTINGER SPF/DMARC NOTE:
 *   NEVER place the visitor's @gmail.com/@yahoo.com address in `From:`.
 *   `from_email` MUST belong to your domain hosted on Hostinger.
 *   The visitor's email is placed in `Reply-To:` so clicking Reply
 *   in your inbox responds directly to the traveler.
 */

// ══════════════════════════════════════════════════════════════════
//  ❶  CONFIGURATION — edit these values for production
// ══════════════════════════════════════════════════════════════════
$toEmail   = 'hello@echoesoftheandes.com';         // Destination inbox (e.g. info@echoesoftheandeslatam.com)
$fromEmail = 'no-reply@echoesoftheandeslatam.com'; // MUST be an email on your Hostinger domain

$config = [
    'to_email'       => $toEmail,
    'to_name'        => 'Echoes of the Andes LATAM',

    // ── Hostinger SMTP Credentials (optional but recommended) ────
    // Create this mailbox in Hostinger hPanel -> Emails.
    // If left as placeholder, the script falls back to PHP mail().
    'smtp_host'      => 'smtp.hostinger.com',
    'smtp_port'      => 587, // STARTTLS
    'smtp_user'      => $fromEmail,
    'smtp_pass'      => 'YOUR_EMAIL_PASSWORD_HERE',

    // ── Sender Identity (SPF/DMARC safe) ─────────────────────────
    'from_email'     => $fromEmail,
    'from_name'      => 'Echoes of the Andes LATAM',
    'subject_prefix' => '[Echoes LATAM]',

    // ── Allowed Origins (CORS) ───────────────────────────────────
    'allowed_origins' => [
        'https://echoesoftheandeslatam.com',
        'https://www.echoesoftheandeslatam.com',
        'https://echoesoftheandes.com',
        'https://www.echoesoftheandes.com',
        'http://localhost:3000',
        'http://localhost:3001',
    ],
];
// ══════════════════════════════════════════════════════════════════

// ── Response & CORS Headers ────────────────────────────────────────
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if (in_array($origin, $config['allowed_origins'], true)) {
    header("Access-Control-Allow-Origin: $origin");
} else {
    header('Access-Control-Allow-Origin: *');
}
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json; charset=UTF-8');

function json_response(int $statusCode, bool $success, string $message): void
{
    http_response_code($statusCode);
    echo json_encode([
        'success' => $success,
        'message' => $message,
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    json_response(405, false, 'Method not allowed.');
}

// ── Parse Body (JSON or Form-Data / URL-Encoded) ──────────────────
$contentType = $_SERVER['CONTENT_TYPE'] ?? '';
$data = [];

if (stripos($contentType, 'application/json') !== false) {
    $rawBody = file_get_contents('php://input');
    $decoded = json_decode($rawBody, true);
    if (!is_array($decoded)) {
        json_response(400, false, 'Invalid JSON request body.');
    }
    $data = $decoded;
} elseif (!empty($_POST)) {
    $data = $_POST;
} else {
    // Fallback if Content-Type header was omitted on a JSON body
    $rawBody = file_get_contents('php://input');
    $decoded = json_decode($rawBody, true);
    if (is_array($decoded)) {
        $data = $decoded;
    } else {
        parse_str($rawBody, $parsed);
        $data = is_array($parsed) ? $parsed : [];
    }
}

if (empty($data)) {
    json_response(400, false, 'Empty request payload.');
}

// ── Anti-Spam Honeypot ─────────────────────────────────────────────
// Hidden field `website` must remain empty for legitimate users.
$honeypot = trim((string)($data['website'] ?? $data['_gotcha'] ?? ''));
if ($honeypot !== '') {
    // Return fake 200 success without sending email
    json_response(200, true, 'Thank you! Your inquiry has been received.');
}

// ── Sanitizers & Header Injection Protection ───────────────────────
function strip_header_injection(string $v): string
{
    return trim(str_replace(["\r", "\n", "\0", '%0a', '%0d', '%0A', '%0D'], ' ', $v));
}

function san_inline(string $v): string
{
    return htmlspecialchars(strip_tags(strip_header_injection($v)), ENT_QUOTES, 'UTF-8');
}

function san_multiline(string $v): string
{
    return htmlspecialchars(strip_tags(trim($v)), ENT_QUOTES, 'UTF-8');
}

$name        = san_inline((string)($data['name'] ?? ''));
$rawEmail    = strip_header_injection((string)($data['email'] ?? ''));
$email       = filter_var(trim($rawEmail), FILTER_SANITIZE_EMAIL);
$phone       = san_inline((string)($data['phone'] ?? ''));
$subject     = san_inline((string)($data['subject'] ?? ''));
$trip        = san_inline((string)($data['trip'] ?? ''));
$destination = san_inline((string)($data['destination'] ?? ''));
$travelDate  = san_inline((string)($data['travelDate'] ?? ''));
$travelers   = san_inline((string)($data['travelers'] ?? $data['guests'] ?? ''));
$message     = san_multiline((string)($data['message'] ?? ''));

// ── Validation ─────────────────────────────────────────────────────
if ($name === '') {
    json_response(400, false, 'Full name is required.');
}

if ($email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    json_response(400, false, 'Please provide a valid email address.');
}

if (mb_strlen($message, 'UTF-8') < 10) {
    json_response(400, false, 'Please include a message of at least 10 characters.');
}

$allowedSubjects = [
    'General Inquiry',
    'Package / Itinerary',
    'Custom Trip Planning',
    'Group Travel',
    'Press & Media',
    'Other',
];
if (!in_array($subject, $allowedSubjects, true)) {
    $subject = 'General Inquiry';
}

// ── Build Email Content ────────────────────────────────────────────
$emailSubject = strip_header_injection($config['subject_prefix'] . ' ' . $subject . ' — ' . $name);

$textBody  = "New Travel Inquiry — Echoes of the Andes LATAM\n";
$textBody .= "==================================================\n\n";
$textBody .= "Name:        $name\n";
$textBody .= "Email:       $email\n";
if ($phone !== '')       $textBody .= "Phone:       $phone\n";
$textBody .= "Subject:     $subject\n";
if ($trip !== '')        $textBody .= "Package:     $trip\n";
if ($destination !== '') $textBody .= "Destination: $destination\n";
if ($travelDate !== '')  $textBody .= "Travel Date: $travelDate\n";
if ($travelers !== '')   $textBody .= "Travelers:   $travelers\n";
$textBody .= "\nMessage:\n$message\n";

function table_row(string $label, string $valueHtml): string
{
    if ($valueHtml === '') return '';
    return "<tr>
      <td style='padding:10px 0;border-bottom:1px solid #f0e8dc;color:#888;width:140px;vertical-align:top'>$label</td>
      <td style='padding:10px 0;border-bottom:1px solid #f0e8dc;color:#2c221e'>$valueHtml</td>
    </tr>";
}

$safeMailLink = htmlspecialchars($email, ENT_QUOTES, 'UTF-8');
$rowsHtml  = table_row('Full Name', "<strong>$name</strong>");
$rowsHtml .= table_row('Client Email', "<a href='mailto:$safeMailLink' style='color:#8b4c39'>$safeMailLink</a>");
$rowsHtml .= table_row('Phone / WhatsApp', $phone);
$rowsHtml .= table_row('Subject', $subject);
$rowsHtml .= table_row('Selected Package', $trip !== '' ? "<strong>$trip</strong>" : '');
$rowsHtml .= table_row('Destination', $destination);
$rowsHtml .= table_row('Est. Travel Date', $travelDate);
$rowsHtml .= table_row('Travelers', $travelers);

$htmlBody = <<<HTML
<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><title>New Inquiry — Echoes of the Andes</title></head>
<body style="font-family:'Helvetica Neue',Arial,sans-serif;background:#f5ede0;padding:30px;margin:0">
  <div style="max-width:620px;margin:0 auto;background:#fff;border-top:4px solid #8b4c39">
    <div style="padding:28px 30px 12px">
      <h2 style="margin:0 0 6px;font-size:18px;color:#2c221e;letter-spacing:2px;text-transform:uppercase">New Travel Inquiry</h2>
      <p style="margin:0;font-size:11px;color:#8b4c39;letter-spacing:1.5px;text-transform:uppercase">Echoes of the Andes LATAM</p>
    </div>
    <div style="padding:16px 30px 30px">
      <table style="width:100%;border-collapse:collapse;font-size:14px;color:#333">
        $rowsHtml
        <tr>
          <td style="padding:12px 0;color:#888;vertical-align:top">Message</td>
          <td style="padding:12px 0;white-space:pre-wrap;line-height:1.65;color:#2c221e">$message</td>
        </tr>
      </table>
    </div>
    <div style="background:#2c221e;padding:16px 30px;text-align:center">
      <p style="margin:0;font-size:10px;color:rgba(245,237,224,0.65);letter-spacing:2px;text-transform:uppercase">
        Echoes of the Andes LATAM &mdash; Reply directly to respond to $safeMailLink
      </p>
    </div>
  </div>
</body>
</html>
HTML;

// ── SMTP Send (Hostinger STARTTLS) ─────────────────────────────────
function smtp_send(
    array $cfg,
    string $toEmail,
    string $toName,
    string $replyToEmail,
    string $replyToName,
    string $subject,
    string $textBody,
    string $htmlBody
): void {
    $boundary = md5(uniqid('b_', true));
    $nl       = "\r\n";

    $headers  = "MIME-Version: 1.0{$nl}";
    $headers .= "Content-Type: multipart/alternative; boundary=\"{$boundary}\"{$nl}";
    $headers .= "From: =?UTF-8?B?" . base64_encode($cfg['from_name']) . "?= <{$cfg['from_email']}>{$nl}";
    $headers .= "Reply-To: =?UTF-8?B?" . base64_encode($replyToName) . "?= <{$replyToEmail}>{$nl}";
    $headers .= "To: =?UTF-8?B?" . base64_encode($toName) . "?= <{$toEmail}>{$nl}";
    $headers .= "Subject: =?UTF-8?B?" . base64_encode($subject) . "?={$nl}";
    $headers .= "Date: " . date('r') . $nl;
    $headers .= "Message-ID: <" . md5(uniqid('', true)) . "@echoesoftheandeslatam.com>{$nl}";
    $headers .= "X-Mailer: PHP/" . PHP_VERSION . $nl;

    $body  = "--{$boundary}{$nl}";
    $body .= "Content-Type: text/plain; charset=UTF-8{$nl}";
    $body .= "Content-Transfer-Encoding: base64{$nl}{$nl}";
    $body .= chunk_split(base64_encode($textBody)) . $nl;
    $body .= "--{$boundary}{$nl}";
    $body .= "Content-Type: text/html; charset=UTF-8{$nl}";
    $body .= "Content-Transfer-Encoding: base64{$nl}{$nl}";
    $body .= chunk_split(base64_encode($htmlBody)) . $nl;
    $body .= "--{$boundary}--";

    $data = $headers . $nl . $body;

    $errno = 0;
    $errstr = '';
    $sock = @fsockopen($cfg['smtp_host'], (int)$cfg['smtp_port'], $errno, $errstr, 15);
    if (!$sock) {
        throw new RuntimeException("SMTP connect failed: $errstr ($errno)");
    }
    stream_set_timeout($sock, 15);

    $read = function () use ($sock): string {
        $buf = '';
        while (!feof($sock)) {
            $line = fgets($sock, 512);
            if ($line === false) break;
            $buf .= $line;
            if (isset($line[3]) && $line[3] === ' ') break;
        }
        return $buf;
    };

    $cmd = function (string $c) use ($sock, $read): string {
        fwrite($sock, $c . "\r\n");
        return $read();
    };

    $expect = function (string $resp, string $code, string $ctx): void {
        if (substr(trim($resp), 0, 3) !== $code) {
            throw new RuntimeException("SMTP $ctx failed: " . trim($resp));
        }
    };

    $expect($read(), '220', 'greeting');
    $expect($cmd('EHLO echoesoftheandeslatam.com'), '250', 'EHLO');
    $expect($cmd('STARTTLS'), '220', 'STARTTLS');

    if (!stream_socket_enable_crypto($sock, true, STREAM_CRYPTO_METHOD_TLS_CLIENT)) {
        throw new RuntimeException('SMTP TLS negotiation failed.');
    }

    $expect($cmd('EHLO echoesoftheandeslatam.com'), '250', 'EHLO after TLS');
    $expect($cmd('AUTH LOGIN'), '334', 'AUTH LOGIN');
    $expect($cmd(base64_encode($cfg['smtp_user'])), '334', 'AUTH user');
    $expect($cmd(base64_encode($cfg['smtp_pass'])), '235', 'AUTH password');
    $expect($cmd("MAIL FROM:<{$cfg['from_email']}>"), '250', 'MAIL FROM');
    $expect($cmd("RCPT TO:<{$toEmail}>"), '250', 'RCPT TO');
    $expect($cmd('DATA'), '354', 'DATA');

    fwrite($sock, $data . "\r\n.\r\n");
    $expect($read(), '250', 'message accepted');

    $cmd('QUIT');
    fclose($sock);
}

// ── Fallback PHP mail() with SPF/DMARC safe headers ────────────────
function php_mail_send(
    array $cfg,
    string $toEmail,
    string $replyToEmail,
    string $replyToName,
    string $subject,
    string $textBody,
    string $htmlBody
): bool {
    $boundary = md5(uniqid('m_', true));
    $nl       = "\r\n";

    $headers  = "MIME-Version: 1.0{$nl}";
    $headers .= "Content-Type: multipart/alternative; boundary=\"{$boundary}\"{$nl}";
    $headers .= "From: =?UTF-8?B?" . base64_encode($cfg['from_name']) . "?= <{$cfg['from_email']}>{$nl}";
    $headers .= "Reply-To: =?UTF-8?B?" . base64_encode($replyToName) . "?= <{$replyToEmail}>{$nl}";
    $headers .= "X-Mailer: PHP/" . PHP_VERSION . $nl;

    $body  = "--{$boundary}{$nl}";
    $body .= "Content-Type: text/plain; charset=UTF-8{$nl}";
    $body .= "Content-Transfer-Encoding: base64{$nl}{$nl}";
    $body .= chunk_split(base64_encode($textBody)) . $nl;
    $body .= "--{$boundary}{$nl}";
    $body .= "Content-Type: text/html; charset=UTF-8{$nl}";
    $body .= "Content-Transfer-Encoding: base64{$nl}{$nl}";
    $body .= chunk_split(base64_encode($htmlBody)) . $nl;
    $body .= "--{$boundary}--";

    $encodedSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';
    return @mail($toEmail, $encodedSubject, $body, $headers, '-f ' . $cfg['from_email']);
}

// ── Execute ────────────────────────────────────────────────────────
try {
    $hasSmtpPass = !empty($config['smtp_pass']) && $config['smtp_pass'] !== 'YOUR_EMAIL_PASSWORD_HERE';
    $cleanClientName = strip_header_injection((string)($data['name'] ?? 'Guest'));

    if ($hasSmtpPass) {
        smtp_send(
            $config,
            $config['to_email'],
            $config['to_name'],
            $email,
            $cleanClientName,
            $emailSubject,
            $textBody,
            $htmlBody
        );
    } else {
        $sent = php_mail_send(
            $config,
            $config['to_email'],
            $email,
            $cleanClientName,
            $emailSubject,
            $textBody,
            $htmlBody
        );
        if (!$sent) {
            throw new RuntimeException('PHP mail() returned false.');
        }
    }

    json_response(200, true, 'Thank you! Your inquiry has been sent. Our travel specialists will reply within 24 hours.');
} catch (RuntimeException $e) {
    error_log('[Echoes Contact] ' . $e->getMessage());
    json_response(
        500,
        false,
        'Could not send your message automatically. Please email us directly at ' . $config['to_email']
    );
}
