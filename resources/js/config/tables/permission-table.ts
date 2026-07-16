import type { ActionProps, TableRow, ColumnProps } from '@/components/custom/custom-table';

import PermissionRoute from '@/routes/permissions';

export const PermissionTableConfig = {
    columns: [
        { label: "Name", key: "name", clsName: "px-4 py-3 text-left text-sm font-semibold text-gray-700" },
        { label: "Label", key: "label", clsName: "px-4 py-3 text-left text-sm font-semibold text-gray-700" },
        { label: "Description", key: "description", clsName: "px-4 py-3 text-left text-sm font-semibold text-gray-700" },
        { label: "Actions", key: "actions", isAction: true, clsName: "px-4 py-3 text-center text-sm font-semibold text-gray-700" },
    ] satisfies ColumnProps[],
    actions: [
        { label: "View", icon: "Eye", route: (product: TableRow) => PermissionRoute.show.url(product.id), clsName: 'inline-flex items-center gap-1 p-3 text-xs text-white bg-blue-600 rounded hover:bg-blue-700 cursor-pointer mx-1', permission: 'view-permission' },
        { label: "Edit", icon: "Pencil", route: (product: TableRow) => PermissionRoute.edit.url(product.id), clsName: 'inline-flex items-center gap-1 p-3 text-xs text-white bg-green-600 rounded hover:bg-green-700 cursor-pointer mx-1', permission: 'edit-permission' },
        { label: "Delete", icon: "Trash2", route: (product: TableRow) => PermissionRoute.destroy.url(product.id), method: 'delete', clsName: 'inline-flex items-center gap-1 p-3 text-xs text-white bg-red-600 rounded hover:bg-red-700 cursor-pointer mx-1', permission: 'delete-permission' },
    ] satisfies ActionProps[]
}
