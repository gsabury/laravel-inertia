import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

import { Label } from '@/components/ui/label';

import { Button } from '@/components/ui/button';

import { CustomTextarea } from '@/components/ui/custom-textarea';

import { Input } from '@/components/ui/input';

import AppLayout from '@/layouts/app-layout';

import ProductRoute from '@/routes/products2';

import { type BreadcrumbItem } from '@/types';
import { Head, usePage } from '@inertiajs/react';

import { Link } from '@inertiajs/react';

import { useForm } from '@inertiajs/react';

import React from 'react';

import InputError from '@/components/input-error';

import { ArrowBigRight, LoaderCircle } from 'lucide-react';

export default function ProductForm({ ...props }) {


    const { product, isView, isEdit } = props;

    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: `${isView ? 'View' : (isEdit ? 'Edit' : 'Create')} Product`,
            href: ProductRoute.index().url,
        },
    ];

    const { data, setData, post, put, processing, errors, reset } = useForm<{
        name: string;
        description: string;
        price: string;
        featured_image: File | null;
        _method: string;
    }>({
        name: product?.name || '',
        description: product?.description || '',
        price: product?.price?.toString() || '',
        featured_image: null,
        _method: isEdit ? 'put' : 'post',
    });

    const submitForm = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (isEdit) {
            post(ProductRoute.update(product.id).url, {
                forceFormData: true,
                onSuccess: () => {
                    reset();
                },
                onError: (errors) => {
                    console.log('Validation Errors:', errors);
                },
            });
        } else {
            post(ProductRoute.store().url, {
                forceFormData: true,
                onSuccess: () => {
                    reset();
                }
            });
        }
    }

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            setData('featured_image', e.target.files[0]);
        }
    };


    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Products" />

            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">

                <div className='ml-auto'>
                    <Link
                        href={ProductRoute.index().url}
                        className='flex items-center px-5 py-3 text-md text-white bg-blue-600 rounded hover:bg-blue-700'>
                        <ArrowBigRight />
                        Back to Products
                    </Link>
                </div>
                <div className="overflow-x-auto">
                    <Card>
                        <CardHeader>
                            <CardTitle>
                                {`${isView ? 'View' : (isEdit ? 'Edit' : 'Create')} Product`}
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <form
                                onSubmit={submitForm}
                                className='flex flex-col gap-4'
                                autoComplete='off'>
                                <div className='grid gap-6'>

                                    {/* Product Name */}
                                    <div className='grid gap-2'>
                                        <Label htmlFor='name' className='font-medium'>
                                            Product Name
                                        </Label>
                                        <Input
                                            value={data.name}
                                            onChange={(e) => setData('name', e.target.value)}
                                            id='name'
                                            name='name'
                                            type='text'
                                            placeholder='Product Name'
                                            tabIndex={1}
                                            disabled={isView || processing} />

                                        <InputError message={errors.name} />
                                    </div>

                                    {/* Product Description */}
                                    <div className='grid gap-2'>
                                        <Label htmlFor='description' className='font-medium'>
                                            Product Description
                                        </Label>
                                        <CustomTextarea
                                            value={data.description}
                                            onChange={(e) => setData('description', e.target.value)}
                                            rows={3}
                                            id='description'
                                            name='description'
                                            placeholder='Product Description'
                                            tabIndex={2}
                                            disabled={isView || processing} />

                                        <InputError message={errors.description} />

                                    </div>

                                    {/* Product Price */}
                                    <div className='grid gap-2'>
                                        <Label htmlFor='price' className='font-medium'>
                                            Product Price
                                        </Label>
                                        <Input
                                            value={data.price}
                                            onChange={(e) => setData('price', e.target.value)}
                                            id='price'
                                            name='price'
                                            type='text'
                                            placeholder='Product Price'
                                            tabIndex={3}
                                            disabled={isView || processing} />

                                        <InputError message={errors.price} />
                                    </div>

                                    {/* Product Feature Image */}
                                    <div className='grid gap-2'>
                                        {!isView && (
                                            <>
                                                <Label htmlFor='featured_image' className='font-medium'>
                                                    Featured Image
                                                </Label><Input
                                                    onChange={handleFileUpload}
                                                    id='featured_image'
                                                    name='featured_image'
                                                    type='file'
                                                    autoFocus
                                                    tabIndex={4} /><InputError message={errors.featured_image} />
                                            </>
                                        )}

                                        {(isView || isEdit) && (
                                            <div>
                                                {(product.featured_image != null) && (
                                                    <img className='h-40 w-60 rounded-lg border' src={`/storage/${product.featured_image}`} alt={product.name} />
                                                )}
                                            </div>
                                        )}

                                    </div>

                                    <div className='grid gap-2'>
                                        {!isView && (
                                            <Button
                                                type="submit"
                                                className="mt-4 w-fit cursor-pointer"
                                                tabIndex={4}
                                                data-test="login-button"
                                            >
                                                {
                                                    processing && (
                                                        <LoaderCircle className='h-4 w-4 animate-spin' />
                                                    )
                                                }
                                                {
                                                    processing ? (isEdit ? 'Updating...' : 'Adding...') : (isEdit ? 'Update' : 'Add')
                                                }
                                            </Button>
                                        )}

                                    </div>
                                </div>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppLayout >
    );
}


