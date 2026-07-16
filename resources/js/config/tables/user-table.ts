import type { ActionProps, TableRow, ColumnProps } from '@/components/custom/custom-table';

import UserRoute from '@/routes/users';

export const UserTableConfig = {
    columns: [
        { label: "Name", key: "name", clsName: "px-4 py-3 text-left text-sm font-semibold text-gray-700" },
        { label: "Email", key: "email", clsName: "px-4 py-3 text-left text-sm font-semibold text-gray-700" },
        { label: "Role", key: "role", clsName: "px-4 py-3 text-left text-sm font-semibold text-gray-700" },
        { label: "Actions", key: "actions", isAction: true, clsName: "px-4 py-3 text-center text-sm font-semibold text-gray-700" },
    ] satisfies ColumnProps[],
    actions: [
        { label: "View", icon: "Eye", route: (product: TableRow) => UserRoute.show.url(product.id), clsName: 'inline-flex items-center gap-1 p-3 text-xs text-white bg-blue-600 rounded hover:bg-blue-700 cursor-pointer mx-1', permission: 'view-user' },
        { label: "Edit", icon: "Pencil", route: (product: TableRow) => UserRoute.edit.url(product.id), clsName: 'inline-flex items-center gap-1 p-3 text-xs text-white bg-green-600 rounded hover:bg-green-700 cursor-pointer mx-1', permission: 'edit-user' },
        { label: "Delete", icon: "Trash2", route: (product: TableRow) => UserRoute.destroy.url(product.id), method: 'delete', clsName: 'inline-flex items-center gap-1 p-3 text-xs text-white bg-red-600 rounded hover:bg-red-700 cursor-pointer mx-1', permission: 'delete-user' },
    ] satisfies ActionProps[]
}
