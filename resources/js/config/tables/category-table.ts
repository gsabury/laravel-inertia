import type { ActionProps, TableRow, ColumnProps } from '@/components/custom/custom-table';

import CategoryRoute from '@/routes/categories';

export const CategoryTableConfig = {
    columns: [
        { label: "Category Name", key: "name", clsName: "px-4 py-3 text-left text-sm font-semibold text-gray-700" },
        { label: "Description", key: "description", clsName: "px-4 py-3 text-left text-sm font-semibold text-gray-700" },
        { label: "Image", key: "image", isImage: true, clsName: "px-4 py-3 text-left text-sm font-semibold text-gray-700" },
        { label: "Created Date", key: "created_at", clsName: "px-4 py-3 text-left text-sm font-semibold text-gray-700" },
        { label: "Actions", key: "actions", isAction: true, clsName: "px-4 py-3 text-center text-sm font-semibold text-gray-700" },
    ] satisfies ColumnProps[],
    actions: [
        { label: "View", icon: "Eye", route: (product: TableRow) => CategoryRoute.show.url(product.id), clsName: 'inline-flex items-center gap-1 p-3 text-xs text-white bg-blue-600 rounded hover:bg-blue-700 cursor-pointer mx-1' , permission: 'view-category'},
        { label: "Edit", icon: "Pencil", route: (product: TableRow) => CategoryRoute.edit.url(product.id), clsName: 'inline-flex items-center gap-1 p-3 text-xs text-white bg-green-600 rounded hover:bg-green-700 cursor-pointer mx-1', permission: 'edit-category' },
        { label: "Delete", icon: "Trash2", route: (product: TableRow) => CategoryRoute.destroy.url(product.id), method: 'delete', clsName: 'inline-flex items-center gap-1 p-3 text-xs text-white bg-red-600 rounded hover:bg-red-700 cursor-pointer mx-1', permission: 'delete-category' },
    ] satisfies ActionProps[]
}
