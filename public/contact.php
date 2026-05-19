<?php
/**
 * contact.php — Echoes of the Andes LATAM · Contact Form Backend
 * ---------------------------------------------------------------
 * Uses raw SMTP via PHP sockets — no Composer or PHPMailer needed.
 * Compatible with Hostinger shared hosting (PHP 7.4+).
 *
 * SETUP: Fill in the $config array below, then upload this file
 * to the root of your Hostinger public_html alongside the Next.js
 * static export.
 */

// ══════════════════════════════════════════════════════════════════
//  ❶  CONFIGURATION — edit these values
// ══════════════════════════════════════════════════════════════════
$config = [
    // ── Destination ────────────────────────────────────────────
    // Email address where you RECEIVE the contact messages.
    // Can be any email (Gmail, etc.).
    'to_email'   => 'hello@echoesoftheandes.com',
    'to_name'    => 'Echoes of the Andes LATAM',

    // ── SMTP Credentials (Hostinger) ───────────────────────────
    // Create this email account first in Hostinger hPanel → Emails.
    'smtp_host'  => 'smtp.hostinger.com',
    'smtp_port'  => 587,                            // STARTTLS
    'smtp_user'  => 'noreply@echoesoftheandeslatam.com',
    'smtp_pass'  => 'YOUR_EMAIL_PASSWORD_HERE',     // ← change this

    // ── Sender identity ────────────────────────────────────────
    'from_email' => 'noreply@echoesoftheandeslatam.com',
    'from_name'  => 'Echoes of the Andes LATAM',
    'subject_prefix' => '[Echoes LATAM]',

    // ── Allowed origins (CORS) ─────────────────────────────────
    'allowed_origins' => [
        'https://echoesoftheandeslatam.com',
        'https://www.echoesoftheandeslatam.com',
        'http://localhost:3000',
        'http://localhost:3001',
    ],
];
// ══════════════════════════════════════════════════════════════════


// ── CORS Headers ───────────────────────────────────────────────────
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if (in_array($origin, $config['allowed_origins'], true)) {
    header("Access-Control-Allow-Origin: $origin");
} else {
    header('Access-Control-Allow-Origin: *');
}
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed.']);
    exit;
}

// ── Parse & Sanitize ───────────────────────────────────────────────
$rawBody = file_get_contents('php://input');
$data    = json_decode($rawBody, true);

if (!is_array($data)) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid request body.']);
    exit;
}

function san(string $v): string {
    return htmlspecialchars(strip_tags(trim($v)), ENT_QUOTES, 'UTF-8');
}

$name    = san($data['name']    ?? '');
$email   = san($data['email']   ?? '');
$phone   = san($data['phone']   ?? '');
$subject = san($data['subject'] ?? '');
$message = san($data['message'] ?? '');

if (empty($name)) {
    http_response_code(422);
    echo json_encode(['error' => 'Name is required.']);
    exit;
}
if (empty($email) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(422);
    echo json_encode(['error' => 'A valid email address is required.']);
    exit;
}
if (strlen($message) < 10) {
    http_response_code(422);
    echo json_encode(['error' => 'Message must be at least 10 characters.']);
    exit;
}

$allowed = ['General Inquiry','Package / Itinerary','Custom Trip Planning','Group Travel','Press & Media','Other'];
if (!in_array($subject, $allowed, true)) {
    $subject = 'General Inquiry';
}

// ── Build email content ────────────────────────────────────────────
$emailSubject = $config['subject_prefix'] . ' ' . $subject . ' — from ' . $name;

$textBody  = "New Contact Form Submission — Echoes of the Andes LATAM\n";
$textBody .= "=======================================================\n\n";
$textBody .= "Name:    $name\n";
$textBody .= "Email:   $email\n";
if (!empty($phone)) $textBody .= "Phone:   $phone\n";
$textBody .= "Subject: $subject\n\n";
$textBody .= "Message:\n$message\n";

$phoneRow = !empty($phone)
    ? "<tr><td style='padding:10px 0;border-bottom:1px solid #f0e8dc;color:#888;width:130px'>Phone</td><td style='padding:10px 0;border-bottom:1px solid #f0e8dc'>$phone</td></tr>"
    : '';

$htmlBody = <<<HTML
<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><title>New Contact Message</title></head>
<body style="font-family:'Helvetica Neue',Arial,sans-serif;background:#f5ede0;padding:30px;margin:0">
  <div style="max-width:600px;margin:0 auto;background:#fff;border-top:3px solid #854E3D">
    <div style="padding:30px 30px 10px">
      <h2 style="margin:0 0 6px;font-size:18px;color:#483331;letter-spacing:2px;text-transform:uppercase">New Contact Message</h2>
      <p style="margin:0;font-size:11px;color:#a0887e;letter-spacing:1px;text-transform:uppercase">Echoes of the Andes LATAM</p>
    </div>
    <div style="padding:20px 30px 30px">
      <table style="width:100%;border-collapse:collapse;font-size:14px;color:#333">
        <tr>
          <td style="padding:10px 0;border-bottom:1px solid #f0e8dc;color:#888;width:130px;vertical-align:top">Name</td>
          <td style="padding:10px 0;border-bottom:1px solid #f0e8dc"><strong>$name</strong></td>
        </tr>
        <tr>
          <td style="padding:10px 0;border-bottom:1px solid #f0e8dc;color:#888;vertical-align:top">Email</td>
          <td style="padding:10px 0;border-bottom:1px solid #f0e8dc"><a href="mailto:$email" style="color:#854E3D">$email</a></td>
        </tr>
        $phoneRow
        <tr>
          <td style="padding:10px 0;border-bottom:1px solid #f0e8dc;color:#888;vertical-align:top">Subject</td>
          <td style="padding:10px 0;border-bottom:1px solid #f0e8dc">$subject</td>
        </tr>
        <tr>
          <td style="padding:10px 0;color:#888;vertical-align:top">Message</td>
          <td style="padding:10px 0;white-space:pre-wrap;line-height:1.6">$message</td>
        </tr>
      </table>
    </div>
    <div style="background:#483331;padding:16px 30px;text-align:center">
      <p style="margin:0;font-size:10px;color:rgba(255,255,255,0.4);letter-spacing:2px;text-transform:uppercase">
        Echoes of the Andes LATAM &mdash; echoesoftheandeslatam.com
      </p>
    </div>
  </div>
</body>
</html>
HTML;

// ── SMTP Send ──────────────────────────────────────────────────────
/**
 * Minimal SMTP client using PHP streams.
 * Supports STARTTLS on port 587 — no extensions needed.
 *
 * @throws RuntimeException on any SMTP error
 */
function smtp_send(array $cfg, string $toEmail, string $toName, string $subject, string $textBody, string $htmlBody): void
{
    $boundary = md5(uniqid('b_', true));
    $nl       = "\r\n";

    // Build MIME message
    $headers  = "MIME-Version: 1.0{$nl}";
    $headers .= "Content-Type: multipart/alternative; boundary=\"{$boundary}\"{$nl}";
    $headers .= "From: =?UTF-8?B?" . base64_encode($cfg['from_name']) . "?= <{$cfg['from_email']}>{$nl}";
    $headers .= "To: =?UTF-8?B?" . base64_encode($toName) . "?= <{$toEmail}>{$nl}";
    $headers .= "Subject: =?UTF-8?B?" . base64_encode($subject) . "?={$nl}";
    $headers .= "Date: " . date('r') . $nl;
    $headers .= "Message-ID: <" . md5(uniqid()) . "@echoesoftheandeslatam.com>{$nl}";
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

    // ── Open TCP connection ──────────────────────────────────────
    $errno = 0; $errstr = '';
    $sock = @fsockopen($cfg['smtp_host'], $cfg['smtp_port'], $errno, $errstr, 15);
    if (!$sock) {
        throw new RuntimeException("SMTP connect failed: $errstr ($errno)");
    }
    stream_set_timeout($sock, 15);

    $read = function() use ($sock): string {
        $buf = '';
        while (!feof($sock)) {
            $line = fgets($sock, 512);
            $buf .= $line;
            // Last line of multi-line response has space after code
            if (isset($line[3]) && $line[3] === ' ') break;
        }
        return $buf;
    };

    $cmd = function(string $c) use ($sock, $read): string {
        fwrite($sock, $c . "\r\n");
        return $read();
    };

    $expect = function(string $resp, string $code, string $ctx) {
        if (substr(trim($resp), 0, 3) !== $code) {
            throw new RuntimeException("SMTP $ctx failed: " . trim($resp));
        }
    };

    // ── SMTP handshake ───────────────────────────────────────────
    $r = $read(); // 220 greeting
    $expect($r, '220', 'greeting');

    $r = $cmd('EHLO echoesoftheandeslatam.com');
    $expect($r, '250', 'EHLO');

    // STARTTLS
    $r = $cmd('STARTTLS');
    $expect($r, '220', 'STARTTLS');

    if (!stream_socket_enable_crypto($sock, true, STREAM_CRYPTO_METHOD_TLS_CLIENT)) {
        throw new RuntimeException('SMTP TLS negotiation failed.');
    }

    $r = $cmd('EHLO echoesoftheandeslatam.com');
    $expect($r, '250', 'EHLO after TLS');

    // AUTH LOGIN
    $r = $cmd('AUTH LOGIN');
    $expect($r, '334', 'AUTH LOGIN');

    $r = $cmd(base64_encode($cfg['smtp_user']));
    $expect($r, '334', 'AUTH user');

    $r = $cmd(base64_encode($cfg['smtp_pass']));
    $expect($r, '235', 'AUTH password');

    // Envelope
    $r = $cmd("MAIL FROM:<{$cfg['from_email']}>");
    $expect($r, '250', 'MAIL FROM');

    $r = $cmd("RCPT TO:<{$toEmail}>");
    $expect($r, '250', 'RCPT TO');

    $r = $cmd('DATA');
    $expect($r, '354', 'DATA');

    fwrite($sock, $data . "\r\n.\r\n");
    $r = $read();
    $expect($r, '250', 'message accepted');

    $cmd('QUIT');
    fclose($sock);
}

// ── Execute ────────────────────────────────────────────────────────
try {
    smtp_send(
        $config,
        $config['to_email'],
        $config['to_name'],
        $emailSubject,
        $textBody,
        $htmlBody
    );
    http_response_code(200);
    echo json_encode(['ok' => true]);
} catch (RuntimeException $e) {
    error_log('[Echoes Contact SMTP] ' . $e->getMessage());
    http_response_code(500);
    echo json_encode([
        'error' => 'Could not send your message. Please contact us directly at ' . $config['to_email'],
    ]);
}
