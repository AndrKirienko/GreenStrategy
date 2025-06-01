<?php

namespace App\Http\Requests\Work;

use App\Enums\TagEnum;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class AdminUpdateRequest extends FormRequest
{
    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'tag' => [
                'required',
                Rule::enum(TagEnum::class),
            ],
            'ua_name' => 'required|string|max:255',
            'ua_description' => 'required|string|max:1000',
            'en_name' => 'nullable|string|max:255',
            'en_description' => 'nullable|string|max:1000',
            'url' => 'nullable|url|max:255',
        ];
    }
}
