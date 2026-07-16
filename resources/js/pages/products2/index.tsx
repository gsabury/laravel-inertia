import AppLayout from '@/layouts/app-layout';

import ProductRoute from '@/routes/products2';

import { type BreadcrumbItem } from '@/types';

import { Link, usePage, Head, router, useForm } from '@inertiajs/react';

import { Alert, AlertDescription } from '@/components/ui/alert';

import React, { useEffect, useState } from 'react';

import { Pencil, Eye, Trash2, CirclePlus, X, Paperclip } from 'lucide-react';

import { Button, Input } from '@headlessui/react';

import { Pagination } from '@/components/ui/pagination';

import { hasPermission } from '@/utils/authorization';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Manage Products',
        href: ProductRoute.index().url,
    },
];

// Defines the shape of a products
interface Product {
    id: number;
    name: string;
    description: string;
    price: number;
    featured_image: string;
    featured_image_original_name: string;
    created_at: string;
}

// Defines the shape of pagination links
interface LinkProps {
    active: boolean;
    label: string;
    url: string;
}

// Defines the shape of paginated products data
interface ProductPagination {
    data: Product[];
    links: LinkProps[];
    from: number;
    to: number;
    total: number;
}

// Defines the shape of filters
interface filterProps {
    search: string;
    perPage: string;
}

// Props for the Index component
interface IndexProps {
    products: ProductPagination;
    filters: filterProps;
    totalCount: number;
    filteredCount: number;
}

// Defines the shape of the flash message
interface flashProps {
    success?: string;
    error?: string;
}

export default function Index({ products, filters, totalCount, filteredCount }: IndexProps) {

    //console.log("All Data: ", usePage().props);

    const { flash } = usePage<{ flash?: flashProps }>().props;

    const flashMessage = flash?.success || flash?.error;

    const [showAlert, setShowAlert] = useState(flashMessage ? true : false);

    const { auth } = usePage().props as any;
    const permissions = auth.permissions;


    // “When a flash message appears, wait 3 seconds, then hide the alert.
    //If the message changes or the component goes away, cancel the old timer.”
    useEffect(() => {
        if (flashMessage) {
            const timer = setTimeout(() => {
                setShowAlert(false);
            }, 3000);

            return () => clearTimeout(timer);
        }
    }, [flashMessage]);


    // Form state for search input
    const { data, setData } = useForm({
        search: filters.search || '',
        perPage: filters.perPage || "10",
    });

    // Handle search input change
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setData('search', value);

        const queryString = {
            search: value || undefined,
            perPage: data.perPage || undefined,
        };

        router.get(ProductRoute.index().url, queryString);
    }

    // Clear search input
    const HandleReset = () => {
        setData('search', '');
        setData('perPage', "10");

        router.get(ProductRoute.index().url, {});
    }

    const handlePerPageChange = (value: string) => {

        setData('perPage', value);

        const queryString = {
            search: data.search || undefined,
            perPage: value || undefined,
        };

        router.get(ProductRoute.index().url, queryString);
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>

            <Head title="Products" />

            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">

                {(showAlert) && (
                    <Alert
                        variant={'default'}
                        className={`${flash?.success ? 'bg-green-800' : (flash?.error ? 'bg-red-800' : '')} ml-auto max-w-md text-white`} >
                        <AlertDescription className='text-white'>
                            {flash?.success ? 'Success' : 'Error'} {' - '}
                            {flashMessage}
                        </AlertDescription>
                    </Alert>
                )}

                <div className='flex w-full justify-between items-center gap-4'>

                    <Input
                        type='text'
                        placeholder='Search ... '
                        className="h-10 w-1/2 border rounded px-3 py-2"
                        name='search'
                        value={data.search}
                        onChange={handleChange} />

                    <Button
                        className="h-10 px-3 text-white bg-red-600 rounded hover:bg-red-700 cursor-pointer"
                        onClick={HandleReset}>
                        <X size={20} />
                    </Button>
                    {hasPermission(permissions, "add-invoice") && (
                        <Link
                            as="button"
                            href={ProductRoute.create().url}
                            className='flex items-center py-3 px-3  text-md text-white bg-sky-600 rounded hover:bg-sky-700 cursor-pointer'>
                            <CirclePlus className='mx-3' />
                            Add Product
                        </Link>
                    )}

                </div>

                <div className="overflow-x-auto">
                    <table className="min-w-full border border-gray-200 rounded-lg overflow-hidden">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">#</th>
                                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Name</th>
                                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Description</th>
                                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Price</th>
                                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Featured Image</th>
                                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Creation Date</th>
                                <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {products.data.length > 0 ? (

                                products.data.map((product, index) => (
                                    <tr className="hover:bg-gray-50" key={product.id ?? index}>
                                        <td className="px-4 py-3 text-sm">{products.from + index}</td>
                                        <td className="px-4 py-3 text-sm font-medium">{product.name}</td>
                                        <td className="px-4 py-3 text-sm">{product.description}</td>
                                        <td className="px-4 py-3 text-sm">{product.price}</td>
                                        <td className="px-4 py-3 text-sm">
                                            {(product.featured_image != null) && (
                                                <img className='h-10 w-10 rounded-lg border' src={`/storage/${product.featured_image}`} alt={product.name} />
                                            )}
                                        </td>
                                        <td className="px-4 py-3 text-sm">{product?.created_at}</td>
                                        <td className="px-4 py-3 text-sm text-center space-x-2">
                                            {hasPermission(permissions, "view-product") && (
                                                <Link
                                                    as={'button'}
                                                    href={ProductRoute.show.url(product.id)}
                                                    className="p-3 text-xs text-white bg-blue-600 rounded hover:bg-blue-700 cursor-pointer">
                                                    <Eye size={15} />
                                                </Link>
                                            )}

                                            {hasPermission(permissions, "edit-product") && (
                                                <Link
                                                    as={'button'}
                                                    href={ProductRoute.edit.url(product.id)}
                                                    className="p-3 text-xs text-white bg-green-600 rounded hover:bg-green-700 cursor-pointer">
                                                    <Pencil size={15} />
                                                </Link>
                                            )}

                                            {hasPermission(permissions, "delete-product") && (
                                                <Button
                                                    as={'button'}
                                                    className="p-3 text-xs text-white bg-red-600 rounded hover:bg-red-700 cursor-pointer"
                                                    onClick={() => {
                                                        if (confirm('Are you sure to delete')) {
                                                            router.delete(ProductRoute.destroy.url(product.id))
                                                        }
                                                    }}>
                                                    <Trash2 size={15} />
                                                </Button>
                                            )}

                                            {hasPermission(permissions, "view-invoice") && (
                                                <Link
                                                    as={'button'}
                                                    href={ProductRoute.invoice.url(product.id)}
                                                    className="p-3 text-xs text-white bg-purple-600 rounded hover:bg-green-700 cursor-pointer">
                                                    <Paperclip size={15} />
                                                </Link>
                                            )}


                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={8} className='text-center text-bold p-3 font-bold text-red-600'>No records found</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <Pagination products={products} perPage={data.perPage} onPerPageChange={handlePerPageChange} totalCount={totalCount} filteredCount={filteredCount} search={data.search} />

            </div>
        </AppLayout>
    );
}
