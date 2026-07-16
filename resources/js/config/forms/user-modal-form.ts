import { CirclePlus } from "lucide-react";

export const UserModalFormConfig = {
    moduleTitle: 'Manage Users',
    title: 'Create User',
    description: 'Fill in the details below to create a new user.',
    addButton: {
        id: 'add-user',
        label: 'Add User',
        className: 'bg-blue-600 text-white rounded-lg px-4 py-2 hover:bg-blue-700 cursor-pointer',
        icon: CirclePlus,
        type: 'button' as const,
        variant: 'default' as const,
        permission: 'add-user'
    },

    fields: [

        {
            id: 'full-name',
            key: 'name',
            name: 'name',
            label: 'Full Name',
            type: 'text',
            placeholder: 'Enter full name',
            autocomplete: 'name',
            tabIndex: 1,
        },

        {
            id: 'email',
            key: 'email',
            name: 'email',
            label: 'Email',
            type: 'text',
            placeholder: 'Enter your email',
            autocomplete: 'email',
            tabIndex: 2,
        },

        {
            id: 'password',
            key: 'password',
            name: 'password',
            label: 'Password',
            type: 'password',
            placeholder: 'Enter your password',
            autocomplete: 'password',
            tabIndex: 3,
        },

        {
            id: 'confirm-password',
            key: 'confirm_password',
            name: 'confirm_password',
            label: 'Confirm Password',
            type: 'password',
            placeholder: 'Confirm your password',
            autocomplete: 'confirm_password',
            tabIndex: 4,
        },

        {
            id: 'role',
            key: 'role',
            name: 'role',
            label: 'Role',
            type: 'single-select',
            tabIndex: 5,
            options: [],
        },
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
            label: 'Save User',
            variant: 'default' as const,
            className: 'cursor-pointer'
        }
    ]
}
