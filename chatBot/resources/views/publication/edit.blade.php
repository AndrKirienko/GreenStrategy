@extends('layouts.app')

@section('content')
    <main>
        <section class="container">
            <h2>Редагувати Публікацію</h2>

            <form class="create-form" method="post" action="{{ route('admin.pubs.update', ['pub' => $pub->id]) }}">
                @csrf
                @method('PUT')
                <fieldset class="form-section">
                    <div class="form-section__wrapper">
                        <h3>Контент публікації</h3>
                    </div>

                    <div class="form-group">
                        <label class="form-group__label" for="ua_title">Заголовок (українською)</label>
                        <input
                                type="text"
                                id="ua_title"
                                name="ua_title"
                                placeholder="Введіть заголовок"
                                required
                                value="{{ $pub->ua_title ?: old('ua_title') }}"
                        />

                        @error('ua_title')
                        <span class="invalid-feedback" role="alert">
                            <strong>{{ $message }}</strong>
                        </span>
                        @enderror
                    </div>

                    <div class="form-group">
                        <label class="form-group__label" for="en_title">Заголовок (англійською)</label>
                        <input
                                type="text"
                                id="en_title"
                                name="en_title"
                                placeholder="Enter a title"
                                required
                                value="{{ $pub->en_title ?: old('en_title') }}"
                        />
                        @error('en_title')
                        <span class="invalid-feedback" role="alert">
                            <strong>{{ $message }}</strong>
                        </span>
                        @enderror
                    </div>

                    <!-- тепер сам input для URL (спочатку прихований) -->
                    <div class="form-group" id="link-url-group">
                        <label class="form-group__label" for="url">Посилання</label>
                        <input
                                type="text"
                                id="url"
                                name="url"
                                placeholder="Введіть URL"
                                value="{{ $pub->url ?: old('url') }}"
                        />
                        @error('url')
                        <span class="invalid-feedback" role="alert">
                            <strong>{{ $message }}</strong>
                        </span>
                        @enderror
                    </div>

                    <!-- і нове поле під ним — ID батьківської публікації -->
                    <div class="form-group" id="parent-id-group">
                        <label class="form-group__label" for="parent_id">ID батьківської публікації</label>
                        <input
                                type="text"
                                id="parent_id"
                                name="parent_id"
                                placeholder="Введіть ID батьківської публікації"
                                value="{{ $pub->parent_id ?: old('parent_id') }}"
                        />
                        @error('parent_id')
                        <span class="invalid-feedback" role="alert">
                            <strong>{{ $message }}</strong>
                        </span>
                        @enderror
                    </div>

                    <div class="form-group" id="description-group-uk">
                        <label class="form-group__label" for="ua_description">Опис (українською)</label>
                        <textarea id="ua_description" name="ua_description" rows="5" placeholder="Введіть опис">{{ $pub->ua_description ?: old('ua_description')}}</textarea>
                        @error('ua_description')
                        <span class="invalid-feedback" role="alert">
                            <strong>{{ $message }}</strong>
                        </span>
                        @enderror
                    </div>
                    <div class="form-group" id="description-group-en">
                        <label class="form-group__label" for="en_description">Опис (англійською)</label>
                        <textarea id="en_description" name="en_description" rows="5" placeholder="Enter a description">{{ $pub->en_description ?: old('en_description') }}</textarea>
                        @error('en_description')
                        <span class="invalid-feedback" role="alert">
                            <strong>{{ $message }}</strong>
                        </span>
                        @enderror
                    </div>
                </fieldset>

                <div>
                    <button type="submit" class="button button--width button--2">
                        Оновити публікацію
                    </button>
                </div>
            </form>
        </section>
    </main>
@endsection
