<?php

namespace App\Http\Requests\Button;

use Illuminate\Foundation\Http\FormRequest;

class UpdateButtonRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'ua_title' => 'nullable|string',
            'en_title' => 'nullable|string',
            'ua_description' => 'nullable|string',
            'en_description' => 'nullable|string',
            'url' => 'nullable|string',
            'parent_id' => 'nullable|integer|exists:buttons,id',
        ];
    }
}
