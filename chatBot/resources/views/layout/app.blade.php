<!DOCTYPE html>
<html lang="uk">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>Вхід в систему адміністрування</title>
    <link rel="stylesheet" href="{{ mix('css/style.css') }}">
</head>
<body>
    @include('layout.header')

    <main>
        @yield('content')
    </main>

    <script src="{{ mix('/js/app.js') }}"></script>
    @yield('scripts')
</body>
</html>
