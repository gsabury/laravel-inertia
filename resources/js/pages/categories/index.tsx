import AppLayout from '@/layouts/app-layout';

import CategoryRoute from '@/routes/categories';

import { type BreadcrumbItem } from '@/types';

import { Link, usePage, Head, router, useForm } from '@inertiajs/react';


import React, { useEffect, useState } from 'react';

import { Pagination } from '@/components/ui/pagination';

import { CustomTable } from '@/components/custom/custom-table';

import { CategoryTableConfig } from '@/config/tables/category-table';

import { CustomModalForm } from '@/components/custom/custom-modal-form';

import { CategoryModalFormConfig } from '@/config/forms/category-modal-form';

import { CustomToast, toast } from '@/components/custom/custom-toast';

import SearchInput from '@/components/custom/searchInput';


const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Manage Categories',
        href: CategoryRoute.index().url,
    },
];


interface Category {
    id: number;
    name: string;
    description: string;
    slug: string;
    created_at: string;
}

interface LinkProps {
    active: boolean;
    label: string;
    url: string;
}

interface CategoryPagination {
    data: Category[];
    links: LinkProps[];
    from: number;
    to: number;
    total: number;
}

interface filterProps {
    search: string;
    perPage: string;
}

interface IndexProps {
    categories: CategoryPagination;
    filters: filterProps;
    totalCount: number;
    filteredCount: number;
}

interface FlashProps extends Record<string, any> {
    flash?: {
        success?: string;
        error?: string;
    };
}

export default function Index({ categories, filters, totalCount, filteredCount }: IndexProps) {


    const [modalOpen, setModalOpen] = useState(false);

    const [mode, setMode] = useState<'create' | 'view' | 'edit'>('create');

    const [selectedCategory, setSelectedCategory] = useState<any>(null);
    const [previewImage, setPreviewImage] = useState<any>(null);


    const { data, setData, errors, processing, reset, post } = useForm({
        name: '',
        description: '',
        image: null,
        _method: 'post',
    });


    // Handle Form Submit
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const endpoint = mode === 'edit' ? CategoryRoute.update(selectedCategory.id).url : CategoryRoute.store().url;

        post(endpoint, {
            forceFormData: true,
            onSuccess: (response: { props: FlashProps }) => {
                const successMessage = response.props.flash?.success;
                const errorMessage = response.props.flash?.error;
                if (successMessage) {
                    toast.success(successMessage);
                } else if (errorMessage) {
                    toast.error(errorMessage);
                }
                closeModal();
            },
            onError: (error: any) => {
                const successMessage = error.props.flash?.error;
                toast.error(successMessage);
            },
        });
    }

    // Close modal
    const closeModal = () => {
        reset();
        setMode('create');
        setPreviewImage(null);
        setSelectedCategory(null);
        setModalOpen(false);
    };

    // Toggle modal (open / close)
    const handleOpeningClosingModal = (open: boolean) => {
        setModalOpen(open);
        if (!open) {
            setMode('create');
            setPreviewImage(null);
            setSelectedCategory(null);
            reset();
        }

    };

    // Open Modal
    const openModal = (mode: 'create' | 'view' | 'edit', category?: any) => {
        setMode(mode);
        setModalOpen(true);
        setData('_method', mode === 'edit' ? 'put' : 'post');
        if (category && typeof category === 'object') {
            Object.entries(category).forEach(([key, value]) => {
                if (key !== 'image') {
                    setData(key as keyof typeof data, value as string | null);
                }
            });
            setPreviewImage(category.image);
            setSelectedCategory(category);
        } else {
            reset();
            setData('_method', 'post');
        }
    };

    // Handle Delete
    const handleDelete = (route: any) => {
        if (confirm('Are you sure to delete')) {
            router.delete(route, {
                onSuccess: (response: { props: FlashProps }) => {
                    const successMessage = response.props.flash?.success;
                    const errorMessage = response.props.flash?.error;
                    if (successMessage) {
                        toast.success(successMessage);
                    } else if (errorMessage) {
                        toast.error(errorMessage);
                    }
                },
                onError: (error: any) => {
                    const errorMessage = error.props.flash?.error;
                    toast.error(errorMessage);
                },
            });
        }
    };


    const {
        data: searchTerm,
        setData: setSearchTerm,
    } = useForm({
        search: filters.search || '',
        perPage: filters.perPage || "2",
    });

    const handlePerPageChange = (value: string) => {
        setSearchTerm('perPage', value);

        const queryString = {
            search: searchTerm.search,
            perPage: value,
        }

        router.get(CategoryRoute.index().url, queryString);
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={CategoryModalFormConfig.moduleTitle} />

            <CustomToast />

            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">

                <div className='flex w-full justify-between items-center gap-4'>

                    <SearchInput
                        searchTerm={searchTerm}
                        setSearchTerm={setSearchTerm}
                        route={CategoryRoute.index().url}
                    />

                    <CustomModalForm
                        addButton={CategoryModalFormConfig.addButton}
                        title={mode == "view" ? "View Category" : mode == "edit" ? "Edit Category" : CategoryModalFormConfig.title}
                        description={CategoryModalFormConfig.description}
                        fields={CategoryModalFormConfig.fields}
                        buttons={CategoryModalFormConfig.buttons}
                        data={data}
                        setData={setData}
                        errors={errors}
                        processing={processing}
                        open={modalOpen}
                        mode={mode}
                        previewImage={previewImage}
                        handleSubmit={handleSubmit}
                        onOpenChange={handleOpeningClosingModal}
                    />
                </div>

                <CustomTable
                    data={categories.data}
                    columns={CategoryTableConfig.columns}
                    actions={CategoryTableConfig.actions}
                    from={categories.from}
                    onDelete={handleDelete}
                    onView={(category) => openModal('view', category)}
                    onEdit={(category) => openModal('edit', category)}
                    isModal={true} />

                <Pagination
                    products={categories}
                    perPage={searchTerm.perPage}
                    onPerPageChange={handlePerPageChange}
                    totalCount={totalCount}
                    filteredCount={filteredCount}
                    search={searchTerm.search} />

            </div>
        </AppLayout>
    );
}
