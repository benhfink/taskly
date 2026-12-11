<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Sanitize input to avoid injection attacks
    $name = htmlspecialchars($_POST['name']);
    $email = htmlspecialchars($_POST['email']);
    $subject = htmlspecialchars($_POST['subject']);
    $message = htmlspecialchars($_POST['message']);

    $content = "!!!NEW FORM SUBMISSION!!!\nName: $name\nEmail: $email\nSubject: $subject\nMessage: $message\n\n";

    $logFile = '/var/www/private/contactFormSubmissions.txt';
    
    file_put_contents($logFile, $content, FILE_APPEND);
}
?>
