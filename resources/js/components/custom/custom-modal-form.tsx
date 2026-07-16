import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";

import { LoaderCircle } from "lucide-react";

import { Field, FieldGroup } from "@/components/ui/field";


import { Input } from "@/components/ui/input";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

import { Label } from "@/components/ui/label";

import type { LucideIcon } from "lucide-react";

import InputError from "../input-error";

import { usePage } from '@inertiajs/react';

import { hasPermission } from "@/utils/authorization";


interface FieldProps {
    id: string;
    key: string;
    name: string;
    label: string;
    type: string;
    placeholder?: string;
    autocomplete?: string;
    tabIndex: number;
    autoFocus?: boolean;
    rows?: number;
    accept?: string;
    options?: { label: string; value: string; key: string }[];
}

interface ButtonProps {
    key: string;
    type: 'button' | 'submit' | 'reset' | undefined;
    label: string;
    variant: 'default' | 'outline' | 'ghost' | 'link' | 'destructive' | undefined;
    className: string;
}

interface AddButtonProps {
    id: string;
    label: string;
    className: string;
    icon: LucideIcon;
    type: 'button' | 'submit' | 'reset' | undefined;
    variant: 'default' | 'outline' | 'ghost' | 'link' | undefined;
    permission: string;
}

interface ExtraDataItmesProps {
    id: number;
    label: string;
    name: string;
}

interface ExtraData {
    [module: string]: ExtraDataItmesProps[];
}

interface FieldOptions {
    key: string;
    label: string;
    value: string;
}

interface CustomModalFormProps {
    addButton: AddButtonProps;
    title: string;
    description: string;
    fields: FieldProps[];
    buttons: ButtonProps[];
    data: Record<string, any>;
    setData: (name: string, value: any) => void;
    processing: boolean;
    errors: Record<string, string>;
    handleSubmit: (data: any) => void;
    open: boolean;
    onOpenChange: (open: boolean) => void;
    mode: string;
    previewImage?: string;
    extraData?: ExtraData;
}

export function CustomModalForm(
    {
        addButton,
        title,
        description,
        fields,
        buttons,
        data,
        setData,
        processing,
        errors,
        handleSubmit,
        open,
        onOpenChange,
        mode = "create",
        previewImage,
        extraData
    }: CustomModalFormProps) {

    const { auth } = usePage().props as any;
    //const roles = auth.roles;
    const permissions = auth.permissions;

    const AddButtonIcon = addButton.icon;

    return (
        <Dialog open={open} onOpenChange={onOpenChange} modal>

            {addButton.permission && hasPermission(permissions, addButton.permission) && (
                <DialogTrigger asChild>
                    <Button
                        type={addButton.type}
                        id={addButton.id}
                        variant={addButton.variant}
                        className={addButton.className}>
                        <AddButtonIcon size={20} />
                        {addButton.label}
                    </Button>
                </DialogTrigger>
            )}

            <DialogContent onInteractOutside={(e) => e.preventDefault()} className="sm:max-w-[700px] max-h-[95vh] overflow-y-auto">
                <form onSubmit={handleSubmit}>

                    <DialogHeader>
                        <DialogTitle>{title}</DialogTitle>
                        <DialogDescription>
                            {description}
                        </DialogDescription>
                    </DialogHeader>

                    <FieldGroup>
                        {fields.map((field) => {

                            const isHiddenPassword = field.type === 'password' && mode !== 'create';

                            if (isHiddenPassword) return null;


                            return (
                                <div key={field.key}>
                                    <Field>

                                        <Label htmlFor={field.id}>{field.label}</Label>

                                        {field.type === 'textarea' ? (
                                            <textarea
                                                id={field.id}
                                                name={field.name}
                                                placeholder={field.placeholder}
                                                autoComplete={field.autocomplete}
                                                tabIndex={field.tabIndex}
                                                autoFocus={field.autoFocus}
                                                rows={field.rows}
                                                className="border-input bg-background min-h-20 w-full rounded-md border px-3 py-2 text-sm"
                                                onChange={(e) => setData(field.name, e.target.value)}
                                                value={data[field.name] || ''}
                                                disabled={processing || mode === 'view'}
                                            />
                                        ) : field.type == "file" ? (
                                            mode != "view" && (
                                                <Input
                                                    id={field.id}
                                                    name={field.name}
                                                    type="file"
                                                    accept={field.accept}
                                                    tabIndex={field.tabIndex}
                                                    autoFocus={field.autoFocus}
                                                    onChange={(e) => setData(field.name, e.target.files?.[0] || null)}
                                                    disabled={processing || mode === 'view'}
                                                />
                                            )
                                        ) : field.type === 'single-select' ? (
                                            <Select disabled={processing || mode === 'view'}
                                                value={data[field.name] || ''}
                                                onValueChange={(value) => setData(field.name, value)}>
                                                <SelectTrigger>
                                                    <SelectValue placeholder={`Select ${field.label}`}></SelectValue>
                                                </SelectTrigger>

                                                <SelectContent>
                                                    {(field.options?.length
                                                        ? field.options
                                                        : (extraData?.[field.key] || []).map((item: any) => ({
                                                            key: item.id,
                                                            value: item.name,
                                                            label: item.label,
                                                        }))
                                                    )?.map((option: FieldOptions) => (
                                                        <SelectItem key={option.key} value={option.value}>
                                                            {option.label}
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        ) :
                                            field.type === 'grouped-checkboxes' ? (
                                                <div className="space-y-2">
                                                    {extraData &&
                                                        Object.entries(extraData).map(([module, permissions]) => (
                                                            <div key={module} className='mb-4 border-b pb-5'>
                                                                <h4 className="text-sm font-bold text-gray-700 capitalize">{module}</h4>

                                                                <div className='ms-4 mt-2 grid grid-cols-3 gap-2 text-md'>
                                                                    {permissions.map((permission) => (
                                                                        <label key={permission.id} className="flex items-center gap-2 text-sm">
                                                                            <input
                                                                                type="checkbox"
                                                                                name={field.name}
                                                                                disabled={processing || mode === 'view'}
                                                                                value={permission.name}
                                                                                checked={data.permissions.includes(permission.name)}
                                                                                onChange={(e) => {
                                                                                    const value = permission.name;
                                                                                    const current = data.permissions || [];

                                                                                    if (e.target.checked) {
                                                                                        setData('permissions', [...current, value]);
                                                                                    } else {
                                                                                        setData(
                                                                                            'permissions',
                                                                                            current.filter((permission: string) => permission !== value),
                                                                                        );
                                                                                    }
                                                                                }}
                                                                            />
                                                                            <span>{permission.label}</span>
                                                                        </label>
                                                                    ))}
                                                                </div>
                                                            </div>
                                                        ))}
                                                </div>
                                            ) :
                                                <Input
                                                    id={field.id}
                                                    name={field.name}
                                                    type={field.type}
                                                    placeholder={field.placeholder}
                                                    autoComplete={field.autocomplete}
                                                    tabIndex={field.tabIndex}
                                                    autoFocus={field.autoFocus}
                                                    accept={field.accept}
                                                    onChange={(e) => setData(field.name, e.target.value)}
                                                    value={data[field.name] || ''}
                                                    disabled={processing || mode === 'view'}
                                                />
                                        }
                                        <InputError message={errors?.[field.name]} />
                                    </Field>
                                </div>
                            )
                        }
                        )}

                        {mode !== "create" && previewImage && (
                            <img width="80" src={`storage/${previewImage}`} alt="Category preview" />
                        )}
                    </FieldGroup>

                    <DialogFooter className="mt-3">
                        {buttons.map((button) => (
                            button.key == 'cancel' ? (
                                <DialogClose asChild key={button.type}>
                                    <Button
                                        type={button.type}
                                        variant={button.variant}
                                        className={button.className}>{button.label}</Button>
                                </DialogClose>
                            ) : (
                                mode != "view" && (
                                    <Button
                                        key={button.type}
                                        type={button.type}
                                        variant={button.variant}
                                        className={button.className}
                                        disabled={processing}>

                                        {
                                            processing && (
                                                <LoaderCircle className='h-4 w-4 animate-spin' />
                                            )
                                        }
                                        {button.label}
                                    </Button>
                                )
                            )
                        ))}
                    </DialogFooter>
                </form>
            </DialogContent>

        </Dialog >
    )
}
