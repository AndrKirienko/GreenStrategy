<header class="dashboard">
    <div class="dashboard-header">
        <div class="dashboard-header__logo">
            <img src="{{mix('/img/logo.png')}}" alt="Логотип">
        </div>
        <div class="dashboard-header__user">
            <span class="dashboard-header__name">Вийти з сторінки адміністратора</span>
            <button class="dashboard-header__logout" type="button" onclick="event.preventDefault(); document.getElementById('logout-form').submit();">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5 5H12V3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H12V19H5V5ZM21 12L17 8V11H9V13H17V16L21 12Z" fill="black"/>
                </svg>
            </button>

            <form id="logout-form" action="{{ route('logout') }}" method="POST" class="d-none">
                @csrf
            </form>
        </div>
    </div>
</header>
