<!DOCTYPE html>
<html lang="uk">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <title>Вхід в систему адміністрування</title>
    <link rel="stylesheet" href="{{ mix('css/style.css') }}">
</head>
<body>
<div class="login-container">
    <h1 class="login-header">Вхід в систему адміністрування</h1>
    <p class="login-description">
        Введіть свою електронну адресу та пароль, щоб отримати доступ до свого облікового запису.
    </p>
    <form action="/login" method="POST" class="login-form" novalidate>
        @csrf
        <div class="form-group" id="group-email">
            <label for="email">Електронна пошта</label>
            <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="vashaposhhta@gmail.com"
                    required
                    value="{{ old('email') }}"
            />

            @error('email')
            <span class="invalid-feedback" role="alert">
                <strong>{{ $message }}</strong>
            </span>
            @enderror
        </div>
        <div class="form-group" id="group-password">
            <label for="password">Пароль</label>
            <input
                    type="password"
                    id="password"
                    name="password"
                    placeholder="**********"
                    required
                    value="{{ old('password') }}"
            />

            @error('password')
            <span class="invalid-feedback" role="alert">
                <strong>{{ $message }}</strong>
            </span>
            @enderror
        </div>
        <button type="submit" class="button button--width button--100">Увійти</button>
    </form>
</div>
<script src="{{ mix('/js/app.js') }}"></script>
</body>
</html>
