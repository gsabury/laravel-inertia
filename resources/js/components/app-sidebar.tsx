import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { dashboard } from '@/routes';
import { type NavItem } from '@/types';
import { Link } from '@inertiajs/react';
import { LayoutGrid, ShoppingBag, BoxIcon, LockIcon, UsersIcon } from 'lucide-react';
import AppLogo from './app-logo';

import products from '@/routes/products';

import products2 from '@/routes/products2';
import categories from '@/routes/categories';

import permissions from '@/routes/permissions';

import { useLayout } from '@/contexts/LayoutContext';

import roles from '@/routes/roles';

import users from '@/routes/users';


import { usePage } from '@inertiajs/react';

const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: dashboard(),
        icon: LayoutGrid,
        permission: '',
    },


    {
        title: 'Products',
        href: products.index(),
        icon: ShoppingBag,
        permission: 'access-products-module',
    },


    {
        title: 'Products 2',
        href: products2.index(),
        icon: ShoppingBag,
        permission: 'access-products-module',
    },

    {
        title: 'Categories',
        href: categories.index(),
        icon: BoxIcon,
        permission: 'access-categories-module',
    },

    {
        title: 'Permission',
        href: permissions.index(),
        icon: LockIcon,
        permission: 'access-permissions-module',
    },

    {
        title: 'Roles',
        href: roles.index(),
        icon: BoxIcon,
        permission: 'access-roles-module',
    },
    {
        title: 'Users',
        href: users.index(),
        icon: UsersIcon,
        permission: 'access-users-module',
    }
];

export function AppSidebar() {

    const { auth } = usePage().props as any;
    const roles = auth.roles;
    const permissions = auth.permissions;

    const filteredNavItems = mainNavItems.filter((item) => !item.permission || permissions.includes(item.permission));


    const { position } = useLayout();

    return (
        <Sidebar side={position} collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={filteredNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}

