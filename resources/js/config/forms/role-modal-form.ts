import { CirclePlus } from "lucide-react";

export const RoleModalFormConfig = {
    moduleTitle: 'Manage Roles',
    title: 'Create Role',
    description: 'Fill in the details below to create a new role.',
    addButton: {
        id: 'add-role',
        label: 'Add Role',
        className: 'bg-blue-600 text-white rounded-lg px-4 py-2 hover:bg-blue-700 cursor-pointer',
        icon: CirclePlus,
        type: 'button' as const,
        variant: 'default' as const,
        permission: 'add-role'
    },

    fields: [

        {
            id: 'role-name',
            key: 'name',
            name: 'name',
            label: 'Role Name',
            type: 'text',
            placeholder: 'Enter role name',
            autocomplete: 'role-name',
            tabIndex: 1,
            autoFocus: true
        },

        {
            id: 'role-label',
            key: 'label',
            name: 'label',
            label: 'Role Label (ex. Create User)',
            type: 'text',
            placeholder: 'Enter role label',
            autocomplete: 'label',
            tabIndex: 2,
        },

        {
            id: 'role-description',
            key: 'description',
            name: 'description',
            label: 'Description',
            type: 'textarea',
            placeholder: 'Enter role description',
            autocomplete: 'description',
            tabIndex: 3,
            rows: 2,
        },
        {
            id: 'permissions',
            key: 'permissions',
            name: 'permissions[]',
            label: 'Permissions',
            type: 'grouped-checkboxes',
            tabIndex: 4,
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
            label: 'Save Role',
            variant: 'default' as const,
            className: 'cursor-pointer'
        }
    ]
}
