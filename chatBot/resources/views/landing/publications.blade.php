@extends('layouts.app')

@section('content')
    <main class="dashboard-content">
        <section class="publications">
            <div class="publications__top">
                <h2 class="publications__title">
                    Всі публікації <span class="publications__count">{{ $totalPublications }}</span>
                </h2>
                <button class="button button--width button--0">
                      <span class="button__icon">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                              d="M18 12.998H13V17.998C13 18.2633 12.8946 18.5176 12.7071 18.7052C12.5196 18.8927 12.2652 18.998 12 18.998C11.7348 18.998 11.4804 18.8927 11.2929 18.7052C11.1054 18.5176 11 18.2633 11 17.998V12.998H6C5.73478 12.998 5.48043 12.8927 5.29289 12.7052C5.10536 12.5176 5 12.2633 5 11.998C5 11.7328 5.10536 11.4785 5.29289 11.2909C5.48043 11.1034 5.73478 10.998 6 10.998H11V5.99805C11 5.73283 11.1054 5.47848 11.2929 5.29094C11.4804 5.1034 11.7348 4.99805 12 4.99805C12.2652 4.99805 12.5196 5.1034 12.7071 5.29094C12.8946 5.47848 13 5.73283 13 5.99805V10.998H18C18.2652 10.998 18.5196 11.1034 18.7071 11.2909C18.8946 11.4785 19 11.7328 19 11.998C19 12.2633 18.8946 12.5176 18.7071 12.7052C18.5196 12.8927 18.2652 12.998 18 12.998Z"
                              fill="white"/>
                    </svg>
                      </span>
                    <a href="{{ route('admin.pubs.create') }}" class="button__text">Створити публікацію</a>
                </button>
            </div>

            <ul class="publications__tabs">
                <li class="publications__tab publications__tab--active" data-filter="Часті питання">Часті питання</li>
                <li class="publications__tab" data-filter="Академ. ресурси">Академ. ресурси</li>
            </ul>

            <div class="publications__filters-wrapper" style="display:none; margin:1rem 0;">
                <div class="publications__filters">
                    <label for="tag-filter" class="visually-hidden"></label>
                    <select id="tag-filter" class="filter-select">
                        <option value="all">Всі теги</option>
                        <option value="Звіт">Звіт</option>
                        <option value="Наукові роботи">Наукові роботи</option>
                        <option value="Конференції">Конференції</option>
                        <option value="Новини">Новини</option>
                    </select>
                    <label for="search-filter" class="visually-hidden"></label>
                    <div class="search-filter">
                        <img src="{{mix('/img/searchIcon.svg')}}" alt="searchIcon">
                        <input
                                type="text"
                                id="search-filter"
                                class="search-filter__input"
                                placeholder="Пошук за назвою…"
                        />
                    </div>
                </div>
            </div>

            <div class="publications__list">
                @foreach($faqs as $button)
                    <div class="publication-item" data-category="Часті питання">
                        <div class="publication-item__wrap">
                            <h3 class="publication-item__title">
                                {{ Str::limit($button->ua_title, 80, '…') }}
                            </h3>
                            <div class="publication-item__info">
                                <span class="publication-item__category">id: {{ $button->id }}</span>
                            </div>
                        </div>
                        <div class="publication-item__actions">
                            <!-- Кнопка редактирования -->
                            <a href="{{ url('admin/pubs/edit/button/' . $button->id) }}"
                               class="action-button action-button--edit">
                                <svg width="40" height="41" viewBox="0 0 40 41" fill="none"
                                     xmlns="http://www.w3.org/2000/svg">
                                    <rect x="0.5" y="1" width="39" height="39" rx="15.5" fill="white"/>
                                    <rect x="0.5" y="1" width="39" height="39" rx="15.5" stroke="#C0C0C0"/>
                                    <path
                                            d="M14.414 24.39L24.556 14.248L23.142 12.834L13 22.976V24.39H14.414ZM15.243 26.39H11V22.147L22.435 10.712C22.6225 10.5245 22.8768 10.4192 23.142 10.4192C23.4072 10.4192 23.6615 10.5245 23.849 10.712L26.678 13.541C26.8655 13.7285 26.9708 13.9828 26.9708 14.248C26.9708 14.5131 26.8655 14.7674 26.678 14.955L15.243 26.39ZM11 28.39H29V30.39H11V28.39Z"
                                            fill="black"/>
                                </svg>
                            </a>

                            <!-- Кнопка удаления -->
                            <button class="action-button action-button--delete" data-id="{{ $button->id }}">
                                <svg width="40" height="41" viewBox="0 0 40 41" fill="none"
                                     xmlns="http://www.w3.org/2000/svg">
                                    <rect x="0.5" y="1" width="39" height="39" rx="15.5" fill="white"/>
                                    <rect x="0.5" y="1" width="39" height="39" rx="15.5" stroke="#C0C0C0"/>
                                    <path
                                            d="M15 29.5C14.45 29.5 13.9793 29.3043 13.588 28.913C13.1967 28.5217 13.0007 28.0507 13 27.5V14.5H12V12.5H17V11.5H23V12.5H28V14.5H27V27.5C27 28.05 26.8043 28.521 26.413 28.913C26.0217 29.305 25.5507 29.5007 25 29.5H15ZM25 14.5H15V27.5H25V14.5ZM17 25.5H19V16.5H17V25.5ZM21 25.5H23V16.5H21V25.5Z"
                                            fill="black"/>
                                </svg>
                            </button>
                        </div>
                    </div>
                @endforeach

                <div class="pagination">
                    {{ $faqs->links() }}
                </div>




{{--                <div class="publication-item" data-category="Академ. ресурси">--}}
{{--                    <div class="publication-item__wrap">--}}
{{--                        <h3 class="publication-item__title">--}}
{{--                            Підкатегорія з довгою назвою, розрахована на дві строчки м...--}}
{{--                        </h3>--}}
{{--                        <div class="publication-item__info">--}}
{{--                            <span class="publication-item__category">Академ. ресурси</span>--}}
{{--                        </div>--}}
{{--                    </div>--}}
{{--                    <div class="publication-item__actions">--}}
{{--                        <button class="action-button action-button--edit">--}}
{{--                            <svg width="40" height="41" viewBox="0 0 40 41" fill="none"--}}
{{--                                 xmlns="http://www.w3.org/2000/svg">--}}
{{--                                <rect x="0.5" y="1" width="39" height="39" rx="15.5" fill="white"/>--}}
{{--                                <rect x="0.5" y="1" width="39" height="39" rx="15.5" stroke="#C0C0C0"/>--}}
{{--                                <path--}}
{{--                                        d="M14.414 24.39L24.556 14.248L23.142 12.834L13 22.976V24.39H14.414ZM15.243 26.39H11V22.147L22.435 10.712C22.6225 10.5245 22.8768 10.4192 23.142 10.4192C23.4072 10.4192 23.6615 10.5245 23.849 10.712L26.678 13.541C26.8655 13.7285 26.9708 13.9828 26.9708 14.248C26.9708 14.5131 26.8655 14.7674 26.678 14.955L15.243 26.39ZM11 28.39H29V30.39H11V28.39Z"--}}
{{--                                        fill="black"/>--}}
{{--                            </svg>--}}
{{--                        </button>--}}
{{--                        <button class="action-button action-button--delete">--}}
{{--                            <svg width="40" height="41" viewBox="0 0 40 41" fill="none"--}}
{{--                                 xmlns="http://www.w3.org/2000/svg">--}}
{{--                                <rect x="0.5" y="1" width="39" height="39" rx="15.5" fill="white"/>--}}
{{--                                <rect x="0.5" y="1" width="39" height="39" rx="15.5" stroke="#C0C0C0"/>--}}
{{--                                <path--}}
{{--                                        d="M15 29.5C14.45 29.5 13.9793 29.3043 13.588 28.913C13.1967 28.5217 13.0007 28.0507 13 27.5V14.5H12V12.5H17V11.5H23V12.5H28V14.5H27V27.5C27 28.05 26.8043 28.521 26.413 28.913C26.0217 29.305 25.5507 29.5007 25 29.5H15ZM25 14.5H15V27.5H25V14.5ZM17 25.5H19V16.5H17V25.5ZM21 25.5H23V16.5H21V25.5Z"--}}
{{--                                        fill="black"/>--}}
{{--                            </svg>--}}

{{--                        </button>--}}
{{--                    </div>--}}
{{--                </div>--}}
            </div>
        </section>
    </main>
@endsection

@section('scripts')

@endsection
