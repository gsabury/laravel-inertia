import AppLayout from '@/layouts/app-layout';

import PermissionRoute from '@/routes/permissions';

import { type BreadcrumbItem } from '@/types';

import { Head, router, useForm, usePage } from '@inertiajs/react';

import React, { useState } from 'react';

import { Pagination } from '@/components/ui/pagination';

import { CustomTable } from '@/components/custom/custom-table';

import { PermissionTableConfig } from '@/config/tables/permission-table';

import { CustomModalForm } from '@/components/custom/custom-modal-form';

import { PermissionModalFormConfig } from '@/config/forms/permission-modal-form';

import { CustomToast, toast } from '@/components/custom/custom-toast';

import SearchInput from '@/components/custom/searchInput';

// test
//import { hasRole, hasPermission } from '@/utils/authorization';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'List of Permissions',
        href: PermissionRoute.index().url,
    },
];


interface Permission {
    id: number;
    module: string;
    name: string;
    label: string;
    description: string;
}

interface LinkProps {
    active: boolean;
    label: string;
    url: string;
}

interface PermissionPagination {
    data: Permission[];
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
    permissions: PermissionPagination;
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

interface ValidationErrorProps {
    label?: string;
    module?: string;
    description?: string;
}

export default function Index({ permissions, filters, totalCount, filteredCount }: IndexProps) {

    // Handle Modal  status (hide, show)
    const [modalOpen, setModalOpen] = useState(false);

    // Handle Modal mode (create, view, edit)
    const [mode, setMode] = useState<'create' | 'view' | 'edit'>('create');

    // Handle selected permission for view or edit
    const [selectedPermission, setSelectedPermission] = useState<any>(null);

    // Handle form data and submission
    const { data, setData, errors, processing, reset, post } = useForm({
        module: '',
        label: '',
        description: '',
        _method: 'post',
    });

    // test
    //console.log("Permissions: ", (usePage().props as any)?.auth.permissions);
    // console.log("Roles: ", (usePage().props as any)?.auth.roles);

    //const prms = (usePage().props as any)?.auth.permissions;
    //const roles = (usePage().props as any)?.auth.roles;
    //console.log(hasPermission(prms, 'view-permission'));
    //console.log(hasRole('Admin', roles));


    // Handle Form Submit
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const endpoint = mode === 'edit' ? PermissionRoute.update(selectedPermission.id).url : PermissionRoute.store().url;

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
            onError: (error: ValidationErrorProps) => {
                toast.error(error?.label || error?.module || error?.description || 'An error occurred while submitting the form.');
            },
        });
    }

    // Close modal
    const closeModal = () => {
        reset();
        setMode('create');
        setSelectedPermission(null);
        setModalOpen(false);
    };

    // Toggle modal (open / close)
    const handleOpeningClosingModal = (open: boolean) => {
        setModalOpen(open);
        if (!open) {
            reset();
            setMode('create');
            setSelectedPermission(null);
        }
    };

    // Open Modal
    const openModal = (mode: 'create' | 'view' | 'edit', permission?: any) => {
        setMode(mode);
        setModalOpen(true);
        setData('_method', mode === 'edit' ? 'put' : 'post');

        if (permission && typeof permission === 'object') {
            Object.entries(permission).forEach(([key, value]) => {
                setData(key as keyof typeof data, value as string | '');
            });
            setSelectedPermission(permission);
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

    // Handle search form data(search, perPage)
    const { data: searchTerm, setData: setSearchTerm } = useForm({
        search: filters.search || '',
        perPage: filters.perPage || "10",
    });

    // Handle search input change
    const handlePerPageChange = (value: string) => {
        setSearchTerm('perPage', value);
        const queryString = {
            search: searchTerm.search,
            perPage: value,
        }
        router.get(PermissionRoute.index().url, queryString);
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>

            <Head title={PermissionModalFormConfig.moduleTitle} />

            <CustomToast />

            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">

                <div className='flex w-full justify-between items-center gap-4'>

                    <SearchInput
                        searchTerm={searchTerm}
                        setSearchTerm={setSearchTerm}
                        route={PermissionRoute.index().url}
                        defaultPerPage={searchTerm.perPage || "10"}
                    />

                    <CustomModalForm
                        addButton={PermissionModalFormConfig.addButton}
                        title={mode == "view" ? "View Permission" : mode == "edit" ? "Edit Permission" : PermissionModalFormConfig.title}
                        description={PermissionModalFormConfig.description}
                        fields={PermissionModalFormConfig.fields}
                        buttons={PermissionModalFormConfig.buttons}
                        data={data}
                        setData={setData}
                        errors={errors}
                        processing={processing}
                        open={modalOpen}
                        mode={mode}
                        handleSubmit={handleSubmit}
                        onOpenChange={handleOpeningClosingModal}
                    />
                </div>

                <CustomTable
                    data={permissions.data}
                    columns={PermissionTableConfig.columns}
                    actions={PermissionTableConfig.actions}
                    from={permissions.from}
                    onDelete={handleDelete}
                    onView={(permission) => openModal('view', permission)}
                    onEdit={(permission) => openModal('edit', permission)}
                    isModal={true} />

                <Pagination
                    products={permissions}
                    perPage={searchTerm.perPage}
                    onPerPageChange={handlePerPageChange}
                    totalCount={totalCount}
                    filteredCount={filteredCount}
                    search={searchTerm.search} />

            </div>
        </AppLayout>
    );
}
