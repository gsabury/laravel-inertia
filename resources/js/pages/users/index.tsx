import AppLayout from '@/layouts/app-layout';

import UserRole from '@/routes/users';

import { type BreadcrumbItem } from '@/types';

import { Head, router, useForm, usePage } from '@inertiajs/react';

import React, { useState } from 'react';

import { Pagination } from '@/components/ui/pagination';

import { CustomTable } from '@/components/custom/custom-table';

import { UserTableConfig } from '@/config/tables/user-table';

import { CustomModalForm } from '@/components/custom/custom-modal-form';

import { UserModalFormConfig } from '@/config/forms/user-modal-form';

import { CustomToast, toast } from '@/components/custom/custom-toast';

import SearchInput from '@/components/custom/searchInput';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Manage Users',
        href: UserRole.index().url,
    },
];


interface User {
    id: number;
    name: string;
    email: string;
    role: string;
}

interface LinkProps {
    active: boolean;
    label: string;
    url: string;
}

interface UserPagination {
    data: User[];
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
    users: UserPagination;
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

interface Role {
    id: number;
    label: string;
    name: string;
}

interface UserPageProps {
    roles: Role[];
    [key: string]: any;
}


export default function Index({ users, filters, totalCount, filteredCount }: IndexProps) {

    const { roles } = usePage<UserPageProps>().props;

    const roleExtraData = { role: roles };


    const [modalOpen, setModalOpen] = useState(false);

    const [mode, setMode] = useState<'create' | 'view' | 'edit'>('create');

    const [selectedUser, setSelectedUser] = useState<any>(null);

    const { data, setData, errors, processing, reset, post } = useForm<{
        name: string;
        email: string;
        password: string;
        confirm_password: string;
        role: string;
        _method: string;
    }>({
        name: '',
        email: '',
        password: '',
        confirm_password: '',
        role: '',
        _method: 'POST',
    });


    // Handle Form Submit
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const endpoint = mode === 'edit' ? UserRole.update(selectedUser.id).url : UserRole.store().url;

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
        setSelectedUser(null);
        setModalOpen(false);
    };

    // Toggle modal (open / close)
    const handleOpeningClosingModal = (open: boolean) => {
        setModalOpen(open);
        if (!open) {
            setMode('create');
            setSelectedUser(null);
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
                Object.entries(role).forEach(([key, value]) => {
                    if (key === 'role' && Array.isArray(value)) {
                        setData('role', value[0]?.name);
                    } else {
                        setData(key as keyof typeof data, (value as string | null) ?? '');
                    }
                });

            });

            setSelectedUser(role);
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


    const { data: searchTerm, setData: setSearchTerm } = useForm({
        search: filters.search || '',
        perPage: filters.perPage || "10",
    });

    const handlePerPageChange = (value: string) => {
        setSearchTerm('perPage', value);
        const queryString = {
            search: searchTerm.search,
            perPage: value,
        }
        router.get(UserRole.index().url, queryString);
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>

            <Head title={UserModalFormConfig.moduleTitle} />

            <CustomToast />

            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">

                <div className='flex w-full justify-between items-center gap-4'>

                    <SearchInput
                        searchTerm={searchTerm}
                        setSearchTerm={setSearchTerm}
                        route={UserRole.index().url}
                        defaultPerPage={searchTerm.perPage}
                    />

                    <CustomModalForm
                        addButton={UserModalFormConfig.addButton}
                        title={mode == "view" ? "View Role" : mode == "edit" ? "Edit Role" : UserModalFormConfig.title}
                        description={UserModalFormConfig.description}
                        fields={UserModalFormConfig.fields}
                        buttons={UserModalFormConfig.buttons}
                        data={data}
                        setData={setData}
                        errors={errors}
                        processing={processing}
                        open={modalOpen}
                        mode={mode}
                        handleSubmit={handleSubmit}
                        onOpenChange={handleOpeningClosingModal}
                        extraData={roleExtraData}
                    />
                </div>

                <CustomTable
                    data={users.data}
                    columns={UserTableConfig.columns}
                    actions={UserTableConfig.actions}
                    from={users.from}
                    onDelete={handleDelete}
                    onView={(permission) => openModal('view', permission)}
                    onEdit={(permission) => openModal('edit', permission)}
                    isModal={true} />

                <Pagination
                    products={users}
                    perPage={searchTerm.perPage}
                    onPerPageChange={handlePerPageChange}
                    totalCount={totalCount}
                    filteredCount={filteredCount}
                    search={searchTerm.search} />

            </div>
        </AppLayout>
    );
}


