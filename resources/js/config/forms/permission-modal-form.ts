import { CirclePlus } from "lucide-react";

export const PermissionModalFormConfig = {
    moduleTitle: 'Manage Permissions',
    title: 'Create Permission',
    description: 'Fill in the details below to create a new permission.',
    addButton: {
        id: 'add-permission',
        label: 'Add Permission',
        className: 'bg-blue-600 text-white rounded-lg px-4 py-2 hover:bg-blue-700 cursor-pointer',
        icon: CirclePlus,
        type: 'button' as const,
        variant: 'default' as const,
        permission: "add-permission",
    },

    fields: [
        {
            id: 'module',
            key: 'module',
            name: 'module',
            label: 'Module Name',
            type: 'single-select',
            placeholder: 'Enter category name',
            tabIndex: 1,
            autoFocus: true,
            options: [
                { label: 'Products', value: 'products', key: 'products' },
                { label: 'Categories', value: 'categories', key: 'categories' },
                { label: 'Permissions', value: 'permissions', key: 'permissions' },
                { label: 'Roles', value: 'roles', key: 'roles' },
                { label: 'Users', value: 'users', key: 'users' },
            ]
        },

        {
            id: 'permission-label',
            key: 'label',
            name: 'label',
            label: 'Permission Label (ex. Create User)',
            type: 'text',
            placeholder: 'Enter permission label',
            autocomplete: 'label',
            tabIndex: 2,
        },

        {
            id: 'description',
            key: 'description',
            name: 'description',
            label: 'Description',
            type: 'textarea',
            placeholder: 'Enter permission description',
            autocomplete: 'description',
            tabIndex: 2,
            rows: 2,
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
            label: 'Save Permission',
            variant: 'default' as const,
            className: 'cursor-pointer'
        }
    ]
}
