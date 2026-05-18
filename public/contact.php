<?php
/**
 * contact.php — Echoes of the Andes Contact Form Backend
 * Deploy this file to the root of your Hostinger hosting directory.
 *
 * Configuration: edit the $config array below with your email settings.
 */

// ── Configuration ─────────────────────────────────────────────
$config = [
    'to_email'     => 'hello@echoesoftheandes.com',   // Where contact emails arrive
    'from_email'   => 'noreply@echoesoftheandes.com', // Sender address (must exist on your hosting)
    'from_name'    => 'Echoes of the Andes Website',
    'subject_prefix' => '[Echoes of the Andes]',
    // Allowed origins for CORS — set to your actual domain in production
    'allowed_origins' => [
        'https://echoesoftheandes.com',
        'https://www.echoesoftheandes.com',
        'http://localhost:3000',
        'http://localhost:3001',
    ],
];

// ── CORS Headers ───────────────────────────────────────────────
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if (in_array($origin, $config['allowed_origins'], true)) {
    header("Access-Control-Allow-Origin: $origin");
} else {
    header("Access-Control-Allow-Origin: *"); // Fallback for static hosts
}
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json; charset=utf-8');

// Handle preflight
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

// Only allow POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed.']);
    exit;
}

// ── Parse Body ─────────────────────────────────────────────────
$rawBody = file_get_contents('php://input');
$data    = json_decode($rawBody, true);

if (!is_array($data)) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid request body.']);
    exit;
}

// ── Sanitize & Validate ────────────────────────────────────────
function sanitize(string $val): string {
    return htmlspecialchars(strip_tags(trim($val)), ENT_QUOTES, 'UTF-8');
}

$name    = sanitize($data['name']    ?? '');
$email   = sanitize($data['email']   ?? '');
$phone   = sanitize($data['phone']   ?? '');
$subject = sanitize($data['subject'] ?? '');
$message = sanitize($data['message'] ?? '');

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

// ── Build Email ────────────────────────────────────────────────
$emailSubject = $config['subject_prefix'] . ' ' . $subject . ' — from ' . $name;

$htmlBody = <<<HTML
<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><title>New Contact Form Submission</title></head>
<body style="font-family: 'Helvetica Neue', Arial, sans-serif; background: #f5ede0; padding: 30px; margin: 0;">
  <div style="max-width: 600px; margin: 0 auto; background: #fff; border-top: 3px solid #854E3D;">
    <div style="padding: 30px 30px 10px;">
      <h2 style="margin: 0 0 6px; font-size: 18px; color: #483331; letter-spacing: 2px; text-transform: uppercase;">
        New Contact Form Submission
      </h2>
      <p style="margin: 0; font-size: 11px; color: #a0887e; letter-spacing: 1px; text-transform: uppercase;">
        Echoes of the Andes Website
      </p>
    </div>
    <div style="padding: 20px 30px 30px;">
      <table style="width: 100%; border-collapse: collapse; font-size: 14px; color: #333;">
        <tr>
          <td style="padding: 10px 0; border-bottom: 1px solid #f0e8dc; color: #888; width: 130px; vertical-align: top;">Name</td>
          <td style="padding: 10px 0; border-bottom: 1px solid #f0e8dc;"><strong>{$name}</strong></td>
        </tr>
        <tr>
          <td style="padding: 10px 0; border-bottom: 1px solid #f0e8dc; color: #888; vertical-align: top;">Email</td>
          <td style="padding: 10px 0; border-bottom: 1px solid #f0e8dc;"><a href="mailto:{$email}" style="color: #854E3D;">{$email}</a></td>
        </tr>
        HTML;

if (!empty($phone)) {
    $htmlBody .= <<<HTML
        <tr>
          <td style="padding: 10px 0; border-bottom: 1px solid #f0e8dc; color: #888; vertical-align: top;">Phone</td>
          <td style="padding: 10px 0; border-bottom: 1px solid #f0e8dc;">{$phone}</td>
        </tr>
        HTML;
}

$htmlBody .= <<<HTML
        <tr>
          <td style="padding: 10px 0; border-bottom: 1px solid #f0e8dc; color: #888; vertical-align: top;">Subject</td>
          <td style="padding: 10px 0; border-bottom: 1px solid #f0e8dc;">{$subject}</td>
        </tr>
        <tr>
          <td style="padding: 10px 0; color: #888; vertical-align: top;">Message</td>
          <td style="padding: 10px 0; white-space: pre-wrap; line-height: 1.6;">{$message}</td>
        </tr>
      </table>
    </div>
    <div style="background: #483331; padding: 16px 30px; text-align: center;">
      <p style="margin: 0; font-size: 10px; color: rgba(255,255,255,0.4); letter-spacing: 2px; text-transform: uppercase;">
        Echoes of the Andes &mdash; echoesoftheandes.com
      </p>
    </div>
  </div>
</body>
</html>
HTML;

$textBody = "New Contact Form Submission — Echoes of the Andes\n";
$textBody .= "================================================\n\n";
$textBody .= "Name:    $name\n";
$textBody .= "Email:   $email\n";
if (!empty($phone)) $textBody .= "Phone:   $phone\n";
$textBody .= "Subject: $subject\n\n";
$textBody .= "Message:\n$message\n";

// ── Send Email ─────────────────────────────────────────────────
$boundary = md5(uniqid('boundary_', true));

$headers  = "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: multipart/alternative; boundary=\"{$boundary}\"\r\n";
$headers .= "From: {$config['from_name']} <{$config['from_email']}>\r\n";
$headers .= "Reply-To: {$name} <{$email}>\r\n";
$headers .= "X-Mailer: PHP/" . phpversion() . "\r\n";

$body  = "--{$boundary}\r\n";
$body .= "Content-Type: text/plain; charset=UTF-8\r\n\r\n";
$body .= $textBody . "\r\n";
$body .= "--{$boundary}\r\n";
$body .= "Content-Type: text/html; charset=UTF-8\r\n\r\n";
$body .= $htmlBody . "\r\n";
$body .= "--{$boundary}--";

$sent = mail($config['to_email'], $emailSubject, $body, $headers);

if ($sent) {
    http_response_code(200);
    echo json_encode(['ok' => true]);
} else {
    // mail() failed — log and return error
    error_log('[Echoes Contact] mail() failed for: ' . $email);
    http_response_code(500);
    echo json_encode(['error' => 'Failed to send email. Please contact us directly at ' . $config['to_email']]);
}
