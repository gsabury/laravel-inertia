import AppLayout from '@/layouts/app-layout';

import ProductRoute from '@/routes/products';

import { type BreadcrumbItem } from '@/types';

import { Link, usePage, Head, router, useForm } from '@inertiajs/react';

import { Alert, AlertDescription } from '@/components/ui/alert';

import React, { useEffect, useState } from 'react';

import { Pencil, Eye, Trash2, CirclePlus, X, Paperclip } from 'lucide-react';

import { Button, Input } from '@headlessui/react';

import { Pagination } from '@/components/ui/pagination';

import { CustomTable } from '@/components/custom/custom-table';

import { ProductTableConfig } from '@/config/tables/product-table';

import SearchInput from '@/components/custom/searchInput';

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


    const { auth } = usePage().props as any;
    const permissions = auth.permissions;

    //console.log(permissions);

    //console.log("All Data: ", usePage().props);

    const { flash } = usePage<{ flash?: flashProps }>().props;

    const flashMessage = flash?.success || flash?.error;

    const [showAlert, setShowAlert] = useState(flashMessage ? true : false);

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
        perPage: filters.perPage || "5",
    });

    const handlePerPageChange = (value: string) => {
        console.log(value);
        setData('perPage', value);

        const queryString = {
            ...(value && { perPage: value }),
            ...(data.search && { search: data.search }),
        };

        router.get(ProductRoute.index().url, queryString);
    }

    // Handle
    const handleDelete = (route: any) => {
        if (confirm('Are you sure to delete')) {
            router.delete(route);
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Products" />

            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">

                {(showAlert) && (
                    <Alert
                        variant={'default'}
                        className={`${flash?.success ? 'bg-green-800' : (flash?.error ? 'bg-red-800' : '')} ml-auto max-w-md text-white`} >
                        <AlertDescription className='text-white'>
                            {flash?.success ? 'Success' : 'Error'} {' '}
                            {flashMessage}
                        </AlertDescription>
                    </Alert>
                )}

                <div className='flex w-full justify-between items-center gap-4'>

                    <SearchInput
                        searchTerm={data}
                        setSearchTerm={setData}
                        route={ProductRoute.index().url}
                    />

                    {hasPermission(permissions, "add-product") && (
                        <Link
                            as="button"
                            href={ProductRoute.create().url}
                            className='flex items-center py-3 px-3  text-md text-white bg-sky-600 rounded hover:bg-sky-700 cursor-pointer'>
                            <CirclePlus className='mx-3' />
                            Add Product
                        </Link>
                    )}


                </div>

                <CustomTable
                    data={products.data}
                    columns={ProductTableConfig.columns}
                    actions={ProductTableConfig.actions}
                    from={products.from}
                    onDelete={handleDelete}
                    onView={(category) => ''}
                    onEdit={(category) => ''}
                    isModal={false} />

                <Pagination products={products} perPage={data.perPage} onPerPageChange={handlePerPageChange} totalCount={totalCount} filteredCount={filteredCount} search={data.search} />
            </div>
        </AppLayout>
    );
}
