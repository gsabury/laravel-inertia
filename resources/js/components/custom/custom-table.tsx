import { Link, router } from "@inertiajs/react";

import * as LucidIcons from 'lucide-react';

import { Badge, type LucideIcon } from 'lucide-react';

import { Button } from "@headlessui/react";

import { Badge as BadgeIcon } from '@/components/ui/badge';

import { usePage } from '@inertiajs/react';

import { hasPermission } from "@/utils/authorization";

export interface ColumnProps {
    label: string;
    key: string;
    clsName: string;
    isImage?: boolean;
    isAction?: boolean;
    type?: string;
}

export interface ActionProps {
    label: string;
    icon: string;
    route: (row: TableRow) => string;
    method?: 'get' | 'post' | 'put' | 'patch' | 'delete';
    clsName: string;
    permission?: string;
}

export interface TableRow {
    [key: string]: any;
}

interface CustomTableProps {
    columns: ColumnProps[];
    actions: ActionProps[];
    data: TableRow[];
    from: number;
    onDelete: (route: any) => void;
    onView: (row: TableRow) => void;
    onEdit: (row: TableRow) => void;
    isModal?: boolean;
}

export const CustomTable = ({ columns, actions, data, from, onDelete, onView, onEdit, isModal }: CustomTableProps) => {

    const { auth } = usePage().props as any;
    //const roles = auth.roles;
    const permissions = auth.permissions;

    const renderActionButton = (row: TableRow) => {
        return (
            <div className="flex items-center justify-center gap-1">
                {actions.map((act, index) => {

                    if (act.permission && !hasPermission(permissions, act.permission)) {
                        return null;
                    }

                    const Icon = LucidIcons[act.icon as keyof typeof LucidIcons] as LucideIcon | undefined;

                    if (isModal) {
                        if (act.label === 'View') {
                            return (
                                <Button
                                    type="button"
                                    key={index}
                                    className={act.clsName}
                                    onClick={() => onView?.(row)}
                                >
                                    {Icon && <Icon size={16} />}
                                    {act.label}
                                </Button>
                            )
                        }

                        if (act.label === 'Edit') {
                            return (
                                <Button
                                    type="button"
                                    key={index}
                                    className={act.clsName}
                                    onClick={() => onEdit?.(row)}
                                >
                                    {Icon && <Icon size={16} />}
                                    {act.label}
                                </Button>
                            )
                        }
                    }


                    if (act.method === 'delete') {
                        return (
                            <button
                                type="button"
                                key={index}
                                className={act.clsName}
                                onClick={() => onDelete(act.route(row))}>
                                {Icon && <Icon size={16} />}
                                {act.label}
                            </button>
                        )
                    }

                    return (
                        <Link
                            as="button"
                            href={act.route(row)}
                            key={index}
                            className={act.clsName}
                        >
                            {Icon && <Icon size={16} />}
                            {act.label}
                        </Link>
                    )
                })}
            </div>
        )
    }

    return (
        <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-200 rounded-lg overflow-hidden">
                <thead className="bg-gray-100">
                    <tr>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">#</th>
                        {columns.map((col, index) => (
                            <th key={col.key} className={col.clsName}>{col.label}</th>
                        ))}
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                    {data.length > 0 ? (
                        data.map((row, index) => (
                            <tr className="hover:bg-gray-50" key={row.id ?? index}>
                                <td className="px-4 py-3 text-sm">{from + index}</td>
                                {columns.map((col, index) => (
                                    <td key={index} className="px-4 py-3 text-sm font-medium">
                                        {(col.isImage) ? (
                                            (row[col.key] !== null) && (
                                                <img className='h-10 w-10 rounded-lg border' src={`/storage/${row[col.key]}`} alt={row.name} />
                                            )
                                        ) : (
                                            col.isAction ? (
                                                renderActionButton(row)
                                            ) : col.type === 'multi-values' && Array.isArray(row[col.key]) ? (
                                                <div className="flex flex-wrap items-center justify-center gap-1">
                                                    {row[col.key].map((permission: any) => (
                                                        <BadgeIcon key={permission.id} className='bg-indigo-100 text-indigo-700'>
                                                            {permission.label || permission.name}
                                                        </BadgeIcon>
                                                    ))}
                                                </div>
                                            ) : (
                                                <span>{row[col.key]}</span>
                                            )
                                        )}

                                    </td>
                                ))}
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan={columns.length + 1} className='text-center text-bold p-3 font-bold text-red-600'>No records found</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}
