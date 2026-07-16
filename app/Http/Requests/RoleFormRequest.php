<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class RoleFormRequest extends FormRequest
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
            'label'       => 'required|string',
            'description' => 'nullable|string',
            'permissions' => 'required|array',
        ];
    }

    public function messages(): array
    {
        return [
            'name.required' => 'Please enter the name',
            'label.required' => 'Please enter the  label',
            'description.required' => 'Please enter the description',
        ];


    }
}
