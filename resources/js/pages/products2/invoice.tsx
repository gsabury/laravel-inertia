import AppLayout from '@/layouts/app-layout';

import products from '@/routes/products2';

import { type BreadcrumbItem } from '@/types';

import { Head, Link } from '@inertiajs/react';

import { usePage } from '@inertiajs/react';

import { PageProps } from '@inertiajs/core';
import { ArrowLeft, CirclePlus } from 'lucide-react';

import InvoiceItems from '@/components/InvoiceItems';
import { Button } from '@/components/ui/button';

import ClickEvent from '@/components/custom/click-event';



const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'View Invoice',
        href: products.index().url,
    },
];

interface Product {
    id: number;
    name: string;
    description: string;
    price: number;
    created_at: string;
    updated_at: string;
    featured_image: string;
    featured_image_original_name: string;
}

interface InvoiceItem {
    name: string;
    price: number;
}

type InvoiceStatus = boolean;

interface InvoiceUser {
    name: string;
    email: string;
    address: string;
}

interface User {
    id: number;
    name: string;
    email: string;
    email_verified_at: string | null;
    created_at: string;
    updated_at: string;
}

interface Auth {
    user: User;
}

interface InvoiceProps {
    product: Product;
    isPaid: InvoiceStatus;
    items: InvoiceItem[];
    user: InvoiceUser;
    auth: Auth;
}

export default function Invoice({ product, isPaid, items, user, auth }: InvoiceProps) {

    //export default function Invoice() {

    //console.log("auth:", auth);

    //console.log("Product:", product);
    // console.log("Is Paid:", isPaid);
    // console.log("Items:", items);
    // console.log("User:", user);
    // console.log("Auth User:", auth);

    // const { items, product } = usePage<InvoiceProps>().props;

    // console.log("Product:", product);
    // console.log("Items:", items);

    //const { product, items, user } = usePage<{ product: Product, items: InvoiceItem[], user: InvoiceUser[] }>().props;
    // console.log("Product: ", product);
    //console.log("Items: ", items);
    //console.log("User: ", user);
    //console.log("All Data: ", usePage().props);


    const handleClickEvent = (event: React.MouseEvent<HTMLButtonElement>) => {
        console.log('Hello', event);

    }

    const handleEditAction = (id: number) => {
        console.log("Edit the item with ", id, " as ID");
    }

    const handleDeleteAction = (id: number) => {
        console.log("Delete the item with ", id, " as ID");
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Invoice" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="overflow-x-auto">
                    <div>
                        <h1 className="text-lg font-bold mb-2">Product Details</h1>
                        <table className="w-full">
                            <thead>
                                <tr>
                                    <th className="border px-4 py-2">Name</th>
                                    <th className="border px-4 py-2">Price</th>
                                    <th className="border px-4 py-2">Invoice Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td className="border px-4 py-2">{product.name}</td>
                                    <td className="border px-4 py-2">${product.price.toFixed(2)}</td>
                                    <td className="border px-4 py-2">
                                        {isPaid ? (
                                            <span className="text-green-500 font-bold">Paid</span>
                                        ) : (
                                            <span className="text-red-500 font-bold">Unpaid</span>
                                        )}
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <InvoiceItems items={items} onEditAction={handleEditAction} onDeleteAction={handleDeleteAction} />

                    <ClickEvent onClickEvent={handleClickEvent} />

                    <div className="mt-4 flex justify-between">
                        <div>
                            <h1 className="text-md font-bold">To</h1>
                            {user && (
                                <div>
                                    <p>{user.name}</p>
                                    <p>{user.email}</p>
                                    <p>{user.address}</p>
                                </div>
                            )
                            }
                        </div>

                        <div>
                            <h2 className="text-md font-bold">Issued By</h2>
                            {auth && (
                                <div>
                                    <p>{auth.user.name}</p>
                                    <p>{auth.user.email}</p>
                                </div>
                            )
                            }
                        </div>
                    </div>
                    <Link
                        as="button"
                        href={products.index().url}
                        className='flex items-center mt-3 py-2 px-2  text-md text-white bg-gray-600 rounded hover:bg-sky-700 cursor-pointer'>
                        <ArrowLeft className='mx-3' />

                    </Link>

                </div>
            </div>
        </AppLayout>
    );
}
