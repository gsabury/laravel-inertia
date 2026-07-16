<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class ProductFormRequest extends FormRequest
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
            'price' => 'required|numeric|min:0',
            //'featured_image' => 'nullable|image|mimes:jpeg, png, jpg, gif|max:2048'
            'featured_image' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048'
        ];
    }

    public function messages(): array
    {
        return [
            'name.required' => 'Please enter the product name',
            'name.string' => 'Product name must be a string',
            'name.max' => 'Product name should not be more than 255 characters',
            'description.required' => 'Please enter the product description',
            'description.string' => 'Product description must be a string',
            'description.max' => 'Product description should not be more than 1000 characters',
            'price.required' => 'Please enter the product price',
            'price.numeric' => 'Product price must be a number',
            'price.min' => 'Product price must be at least 0',
            'featured_image.image' => 'Product feature image must a file of type: jpeg, png, jgp or gif',
            'featured_image.mimes' => 'Product feature image must not be greater than 2048 KB',
        ];
    }
}
