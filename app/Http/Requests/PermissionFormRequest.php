<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class PermissionFormRequest extends FormRequest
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
            'module' => 'required',
            //'name' => 'required',
            'label' => 'required',
            'description' => 'required',
        ];
    }

    public function messages(): array
    {
        return [
            'module.required' => 'Please enter the module',
            //'name.required' => 'Please enter the name',
            'label.required' => 'Please enter the  label',
            'description.required' => 'Please enter the description',
        ];
    }
}
