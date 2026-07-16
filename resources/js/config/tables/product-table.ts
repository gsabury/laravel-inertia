import type { ActionProps, TableRow } from '@/components/custom/custom-table';

import products from '@/routes/products';

export const ProductTableConfig = {
    columns: [
        { label: "Product Name", key: "name", clsName: "px-4 py-3 text-left text-sm font-semibold text-gray-700" },
        { label: "Description", key: "description", clsName: "px-4 py-3 text-left text-sm font-semibold text-gray-700" },
        { label: "Price", key: "price", clsName: "px-4 py-3 text-left text-sm font-semibold text-gray-700" },
        { label: "Featured Image", key: "featured_image", isImage: true, clsName: "px-4 py-3 text-left text-sm font-semibold text-gray-700" },
        { label: "Created Date", key: "created_at", clsName: "px-4 py-3 text-left text-sm font-semibold text-gray-700" },
        { label: "Actions", key: "actions", isAction: true, clsName: "px-4 py-3 text-center text-sm font-semibold text-gray-700" },
    ],
    actions: [
        { label: "View", icon: "Eye", route: (product: TableRow) => products.show.url(product.id), clsName: 'inline-flex items-center gap-1 p-3 text-xs text-white bg-blue-600 rounded hover:bg-blue-700 cursor-pointer mx-1', permission: 'view-product' },
        { label: "Edit", icon: "Pencil", route: (product: TableRow) => products.edit.url(product.id), clsName: 'inline-flex items-center gap-1 p-3 text-xs text-white bg-green-600 rounded hover:bg-green-700 cursor-pointer mx-1', permission: 'edit-product' },
        { label: "Delete", icon: "Trash2", route: (product: TableRow) => products.destroy.url(product.id), method: 'delete', clsName: 'inline-flex items-center gap-1 p-3 text-xs text-white bg-red-600 rounded hover:bg-red-700 cursor-pointer mx-1', permission: 'delete-product' },
        { label: "Invoice", icon: "Paperclip", route: (product: TableRow) => products.invoice.url(product.id), clsName: 'inline-flex items-center gap-1 p-3 text-xs text-white bg-purple-600 rounded hover:bg-purple-700 cursor-pointer mx-1', permission: 'view-invoice' },
    ] satisfies ActionProps[]
}
