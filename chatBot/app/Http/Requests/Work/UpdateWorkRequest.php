<?php

namespace App\Http\Requests\Work;

use App\Enums\TagEnum;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateWorkRequest extends FormRequest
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
            'tag' => [
                'nullable',
                'integer',
                Rule::in(array_column(TagEnum::cases(), 'value')),
            ],
            'ua_name' => 'nullable|string',
            'en_name' => 'nullable|string',
            'ua_description' => 'nullable|string',
            'en_description' => 'nullable|string',
            'url' => 'nullable|string',
        ];
    }
}
