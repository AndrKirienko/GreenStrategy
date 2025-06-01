@extends('layouts.app')

@section('content')
    <main>
        <section class="container">
            <h2>Редагувати Публікацію</h2>

            <form class="create-form" method="post" action="{{ route('admin.work.update', ['work' => $work->id]) }}">
                @csrf
                @method('PUT')
                <fieldset class="form-section">
                    <div class="form-section__wrapper">
                        <h3>Контент публікації</h3>
                    </div>

                    <div class="form-group">
                        <label class="form-group__label" for="ua_name">Заголовок (українською)</label>
                        <input
                                type="text"
                                id="ua_name"
                                name="ua_name"
                                placeholder="Введіть заголовок"
                                required
                                value="{{ $work->ua_name ?: old('ua_name') }}"
                        />

                        @error('ua_name')
                        <span class="invalid-feedback" role="alert">
                            <strong>{{ $message }}</strong>
                        </span>
                        @enderror
                    </div>

                    <div class="form-group">
                        <label class="form-group__label" for="en_name">Заголовок (англійською)</label>
                        <input
                                type="text"
                                id="en_name"
                                name="en_name"
                                placeholder="Enter a title"
                                required
                                value="{{ $work->en_name ?: old('en_name') }}"
                        />
                        @error('en_name')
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
                                value="{{ $work->url ?: old('url') }}"
                        />
                        @error('url')
                        <span class="invalid-feedback" role="alert">
                            <strong>{{ $message }}</strong>
                        </span>
                        @enderror
                    </div>

                    <div class="form-group" id="tag-group">
                        <label class="form-group__label" for="tag">Оберіть тег</label>
                        <div class="select-wrapper">
                            <select id="tag" name="tag">
                                @foreach(App\Enums\TagEnum::getCases() as $tag)
                                    <option value="{{ $tag['value'] }}" {{ $work->tag == $tag['value'] ? 'selected' : '' }}>
                                        {{ $tag['ua_label'] }}
                                    </option>
                                @endforeach
                            </select>

                            @error('tag')
                            <span class="invalid-feedback" role="alert">
                                    <strong>{{ $message }}</strong>
                                </span>
                            @enderror
                        </div>
                    </div>

                    <div class="form-group" id="description-group-uk">
                        <label class="form-group__label" for="ua_description">Опис (українською)</label>
                        <textarea id="ua_description" name="ua_description" rows="5" placeholder="Введіть опис">{{ $work->ua_description ?: old('ua_description')}}</textarea>
                        @error('ua_description')
                        <span class="invalid-feedback" role="alert">
                            <strong>{{ $message }}</strong>
                        </span>
                        @enderror
                    </div>
                    <div class="form-group" id="description-group-en">
                        <label class="form-group__label" for="en_description">Опис (англійською)</label>
                        <textarea id="en_description" name="en_description" rows="5" placeholder="Enter a description">{{ $work->en_description ?: old('en_description') }}</textarea>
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
