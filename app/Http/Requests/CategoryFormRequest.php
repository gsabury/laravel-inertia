<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class CategoryFormRequest extends FormRequest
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
            'name' => 'required|string|max:55',
            'description' => 'required|string|max:1000',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048'
        ];
    }

    public function messages(): array
    {
        return [
            'name.required' => 'Please enter the category name',
            'name.string' => 'Category name must be a string',
            'name.max' => 'Category name should not be more than 255 characters',
            'description.required' => 'Please enter the category description',
            'description.string' => 'Category description must be a string',
            'description.max' => 'Category description should not be more than 1000 characters',
            'featured_image.image' => 'Category image must a file of type: jpeg, png, jgp or gif',
            'featured_image.mimes' => 'Category image must not be greater than 2048 KB',
        ];
    }
}
