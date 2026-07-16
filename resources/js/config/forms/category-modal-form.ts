import { CirclePlus } from "lucide-react";

export const CategoryModalFormConfig = {
    moduleTitle: 'Manage Categories',
    title: 'Create Category',
    description: 'Fill in the details below to create a new category.',
    addButton: {
        id: 'add-category',
        label: 'Add Category',
        className: 'bg-blue-600 text-white rounded-lg px-4 py-2 hover:bg-blue-700 cursor-pointer',
        icon: CirclePlus,
        type: 'button' as const,
        variant: 'default' as const,
        permission: 'add-category'
    },

    fields: [
        {
            id: 'category-name',
            key: 'name',
            name: 'name',
            label: 'Category Name',
            type: 'text',
            placeholder: 'Enter category name',
            autocomplete: 'name',
            tabIndex: 1,
            autoFocus: true,
        },

        {
            id: 'category-description',
            key: 'description',
            name: 'description',
            label: 'Description',
            type: 'textarea',
            placeholder: 'Enter category description',
            autocomplete: 'description',
            tabIndex: 2,
            rows: 3
        },

        {
            id: 'category-image',
            key: 'image',
            name: 'image',
            label: 'Image (optional)',
            type: 'file',
            accept: 'image/*',
            tabIndex: 3,
        }

    ],

    buttons: [
        {
            key: 'cancel',
            type: 'button' as const,
            label: 'Cancel',
            variant: 'ghost' as const,
            className: 'bg-gray-300 text-gray-700 rounded-lg px-4 py-2 hover:bg-gray-400 cursor-pointer'
        },

        {
            key: 'submit',
            type: 'submit' as const,
            label: 'Save Category',
            variant: 'default' as const,
            className: 'cursor-pointer'
        }
    ]
}
