<?php

// Preserve the current app key on repeated setup runs. Never rotate it automatically.
$root = dirname(__DIR__);
chdir($root);
if (! is_file('.env')) {
    fwrite(STDERR, "Missing .env; copy .env.example first.\n");
    exit(1);
}
if (preg_match('/^APP_KEY=[^\r\n]+/m', file_get_contents('.env'))) {
    exit(0);
}
passthru(escapeshellarg(PHP_BINARY).' artisan key:generate --ansi', $status);
exit($status);
