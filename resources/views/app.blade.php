<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">

    <title inertia>{{ config('app.name', 'Laravel') }}</title>

    <meta name="theme-color" content="#090d0b">
    <script>
        try { document.documentElement.classList.toggle('dark', localStorage.getItem('theme') !== 'light'); }
        catch (_) { document.documentElement.classList.add('dark'); }
    </script>

    <!-- Scripts -->
    @routes
    @viteReactRefresh
    @vite(['resources/js/app.tsx'])
    @inertiaHead

</head>
<body class="font-sans antialiased">
    @inertia
</body>
</html>
