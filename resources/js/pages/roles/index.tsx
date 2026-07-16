import AppLayout from '@/layouts/app-layout';

import RoleRoute from '@/routes/roles';

import { type BreadcrumbItem } from '@/types';

import { Head, router, useForm, usePage } from '@inertiajs/react';

import React, { useState } from 'react';

import { Pagination } from '@/components/ui/pagination';

import { CustomTable } from '@/components/custom/custom-table';

import { RoleTableConfig } from '@/config/tables/role-table';

import { CustomModalForm } from '@/components/custom/custom-modal-form';

import { RoleModalFormConfig } from '@/config/forms/role-modal-form';

import { CustomToast, toast } from '@/components/custom/custom-toast';

import SearchInput from '@/components/custom/searchInput';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Manage Roles',
        href: RoleRoute.index().url,
    },
];


interface Role {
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

interface RolePagination {
    data: Role[];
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
    roles: RolePagination;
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


interface RolePageProps {
    [key: string]: any;
}

export default function Index({ roles, filters, totalCount, filteredCount }: IndexProps) {

    const { permissionList } = usePage<RolePageProps>().props;

    const [modalOpen, setModalOpen] = useState(false);

    const [mode, setMode] = useState<'create' | 'view' | 'edit'>('create');

    const [selectedRole, setSelectedRole] = useState<any>(null);

    const { data, setData, errors, processing, reset, post } = useForm<{
        label: string;
        description: string;
        permissions: string[];
        _method: string;
    }>({
        label: '',
        description: '',
        permissions: [],
        _method: 'POST',
    });


    // Handle Form Submit
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const endpoint = mode === 'edit' ? RoleRoute.update(selectedRole.id).url : RoleRoute.store().url;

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
                //console.error('Error submitting form:', error);
            },
        });

    }

    // Close modal
    const closeModal = () => {
        reset();
        setMode('create');
        setSelectedRole(null);
        setModalOpen(false);
    };

    // Toggle modal (open / close)
    const handleOpeningClosingModal = (open: boolean) => {
        setModalOpen(open);
        if (!open) {
            setMode('create');
            setSelectedRole(null);
            reset();
        }

    };

    // Open Modal
    const openModal = (mode: 'create' | 'view' | 'edit', role?: any) => {

        setMode(mode);
        setModalOpen(true);
        setData('_method', mode === 'edit' ? 'put' : 'post');
        if (role && typeof role === 'object') {

            Object.entries(role).forEach(([key, value]) => {
                if (key === 'permissions' && Array.isArray(value)) {
                    setData(
                        'permissions',
                        value.map((permission: any) => permission.name),
                    );
                } else {
                    setData(key as keyof typeof data, value as string | '');
                }

            });

            setSelectedRole(role);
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
        perPage: filters.perPage || "10",
    });

    const handlePerPageChange = (value: string) => {
        setSearchTerm('perPage', value);

        const queryString = {
            search: searchTerm.search,
            perPage: value,
        }

        router.get(RoleRoute.index().url, queryString);
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={RoleModalFormConfig.moduleTitle} />

            <CustomToast />

            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">

                <div className='flex w-full justify-between items-center gap-4'>

                    <SearchInput
                        searchTerm={searchTerm}
                        setSearchTerm={setSearchTerm}
                        route={RoleRoute.index().url}
                        defaultPerPage={searchTerm.perPage}
                    />

                    <CustomModalForm
                        addButton={RoleModalFormConfig.addButton}
                        title={mode == "view" ? "View Role" : mode == "edit" ? "Edit Role" : RoleModalFormConfig.title}
                        description={RoleModalFormConfig.description}
                        fields={RoleModalFormConfig.fields}
                        buttons={RoleModalFormConfig.buttons}
                        data={data}
                        setData={setData}
                        errors={errors}
                        processing={processing}
                        open={modalOpen}
                        mode={mode}
                        handleSubmit={handleSubmit}
                        onOpenChange={handleOpeningClosingModal}
                        extraData={permissionList}
                    />
                </div>

                <CustomTable
                    data={roles.data}
                    columns={RoleTableConfig.columns}
                    actions={RoleTableConfig.actions}
                    from={roles.from}
                    onDelete={handleDelete}
                    onView={(permission) => openModal('view', permission)}
                    onEdit={(permission) => openModal('edit', permission)}
                    isModal={true} />

                <Pagination
                    products={roles}
                    perPage={searchTerm.perPage}
                    onPerPageChange={handlePerPageChange}
                    totalCount={totalCount}
                    filteredCount={filteredCount}
                    search={searchTerm.search} />

            </div>
        </AppLayout>
    );
}


