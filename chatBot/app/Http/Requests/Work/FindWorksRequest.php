<?php

namespace App\Http\Requests\Work;

use App\Enums\TagEnum;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class FindWorksRequest extends FormRequest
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
                Rule::enum(TagEnum::class)
            ],
            'locale' => 'nullable|string',
            'per_page' => 'nullable|integer',
            'search' => 'nullable|string',
        ];
    }
}
