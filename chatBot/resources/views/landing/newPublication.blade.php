@extends('layouts.app')

@section('content')
    <main>
        <section class="container">
            <h2>Створити Публікацію</h2>

            <form class="create-form" novalidate>
                <fieldset class="form-section">
                    <div class="form-section__wrapper">
                        <h3>Розділ публікації</h3>
                        <p>
                            В залежності від вибору категорії, ви зможете або не зможете обрати Гет публікації.
                        </p>
                    </div>
                    <div class="form-group" id="category-group">
                        <label class="form-group__label" for="category">Оберіть категорію</label>
                        <div class="select-wrapper">
                            <select id="category" name="category" required>
                                <option value="" disabled selected hidden>Категорія</option>
                                <option value="faq">Часті питання</option>
                                <option value="resources">Академ. ресурси</option>
                            </select>
                        </div>
                    </div>

                    <div class="form-group hidden" id="tag-group">
                        <label class="form-group__label" for="tag">Оберіть тег</label>
                        <div class="select-wrapper">
                            <select id="tag" name="tag">
                                <option value="">Тег</option>
                                <option value="news">Новини</option>
                                <option value="report">Звіт</option>
                                <option value="conf">Конференції</option>
                            </select>
                        </div>
                    </div>
                </fieldset>

                <fieldset class="form-section">
                    <div class="form-section__wrapper">
                        <h3>Контент публікації</h3>
                        <p>
                            Оберіть, клікніть і заповніть необхідні розділи публікації.
                        </p>
                    </div>

                    <div class="form-group">
                        <label class="form-group__label" for="title-uk">Заголовок (українською)</label>
                        <input
                                type="text"
                                id="title-uk"
                                name="title-uk"
                                placeholder="Введіть заголовок"
                                required
                        />
                    </div>

                    <div class="form-group">
                        <label class="form-group__label" for="title-en">Заголовок (англійською)</label>
                        <input
                                type="text"
                                id="title-en"
                                name="title-en"
                                placeholder="Enter a title"
                                required
                        />
                    </div>

                    <div class="form-group checkbox-group" id="link-settings-group">
                        <input
                                type="checkbox"
                                id="show-link-settings"
                                name="showLinkSettings"
                        />
                        <label for="show-link-settings">Показувати параметри посилання</label>
                    </div>

                    <!-- тепер сам input для URL (спочатку прихований) -->
                    <div class="form-group hidden" id="link-url-group">
                        <label class="form-group__label" for="link-url">Посилання</label>
                        <input
                                type="text"
                                id="link-url"
                                name="linkUrl"
                                placeholder="Введіть URL"
                        />
                    </div>

                    <!-- і нове поле під ним — ID батьківської публікації -->
                    <div class="form-group hidden" id="parent-id-group">
                        <label class="form-group__label" for="parent-id">ID батьківської публікації</label>
                        <input
                                type="text"
                                id="parent-id"
                                name="parentId"
                                placeholder="Введіть ID батьківської публікації"
                        />
                    </div>

                    <div class="form-group checkbox-group hidden" id="show-description-group">
                        <input type="checkbox" id="show-description" name="showDescription">
                        <label for="show-description">Показувати опис</label>
                    </div>
                    <div class="form-group hidden" id="description-group-uk">
                        <label class="form-group__label" for="description-uk">Опис (українською)</label>
                        <textarea id="description-uk" name="description" rows="5" placeholder="Введіть опис"></textarea>
                    </div>
                    <div class="form-group hidden" id="description-group-en">
                        <label class="form-group__label" for="description-en">Опис (англійською)</label>
                        <textarea id="description-en" name="description" rows="5"
                                  placeholder="Enter a description"></textarea>
                    </div>

                    <div class="form-group checkbox-group hidden" id="show-button-settings-group">
                        <input type="checkbox" id="show-button-settings" name="showButtonSettings">
                        <label for="show-button-settings">Показувати параметри кнопки</label>
                    </div>
                    <div class="form-group hidden" id="button-text-group">
                        <label class="form-group__label" for="button-text">Текст кнопки</label>
                        <input type="text" id="button-text" name="buttonText" placeholder="Введіть текст кнопки">
                    </div>
                    <div class="form-group hidden" id="button-url-group">
                        <label class="form-group__label" for="button-url">URL - кнопки</label>
                        <input type="text" id="button-url" name="buttonUrl" placeholder="Введіть URL кнопки">
                    </div>
                </fieldset>

                <div>
                    <button type="submit" class="button button--width button--2">
                        Створити публікацію
                    </button>
                </div>
            </form>
        </section>
    </main>
@endsection
