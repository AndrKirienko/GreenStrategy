<?php

namespace App\Http\Requests\Publication;

use Illuminate\Foundation\Http\FormRequest;

class UpdateRequest extends FormRequest
{
    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'ua_title' => 'required|string|max:255',
            'en_title' => 'required|string|max:255',
            'ua_description' => 'nullable|string|max:1000',
            'en_description' => 'nullable|string|max:1000',
            'url' => 'nullable|url|max:255',
            'parent_id' => 'nullable|integer|exists:buttons,id',
        ];
    }
}
