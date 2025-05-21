import type { ReactNode } from 'react';
import { MdEmail } from "react-icons/md";
import { IoAppsSharp, IoHomeSharp } from "react-icons/io5";
import { CiViewTable } from 'react-icons/ci';
import { FaFolder, FaLock, FaWpforms } from 'react-icons/fa';
import { TbError404 } from 'react-icons/tb';

export interface MenuConfigItem {
    label: string;
    key: string;
    icon: ReactNode;
    children?: MenuConfigItem[];
}

export const menuConfig: MenuConfigItem[] = [
    { label: "Dashboard", key: "/", icon: <IoHomeSharp size={20} /> },

    {
        label: "Pages",
        key: "pages",
        icon: <FaFolder size={20} />,
        children: [
            { label: "Table", key: "/pages/table", icon: <CiViewTable size={20} /> },
            { label: "Form", key: "/pages/forms", icon: <FaWpforms size={20} /> },
        ]
    },
    {
        label: "Applications",
        key: "applications",
        icon: <IoAppsSharp size={20} />,
        children: [
            {
                label: "Mail",
                key: "/applications/mail",
                icon: <MdEmail size={20} />
            },
        ]
    },
    {
        label: "Authentication",
        key: "authentication",
        icon: <FaLock size={20} />,
        children: [
            { label: "Sign In", key: "/auth/login", icon: <CiViewTable size={20} /> },
            { label: "Sign Up", key: "/auth/register", icon: <FaWpforms size={20} /> },
        ]
    },
    {
        label: "No Link 1",
        key: "test1",
        icon: <TbError404 size={20} />,
        children: [
            { label: "Temp 1", key: "/link-1x", icon: <TbError404 size={20} /> },
            { label: "Temp 2", key: "/link-1y", icon: <TbError404 size={20} /> },
        ]
    },
    {
        label: "No Link 2",
        key: "test2",
        icon: <TbError404 size={20} />,
        children: [
            { label: "Temp 1", key: "/link-2x", icon: <TbError404 size={20} /> },
            { label: "Temp 2", key: "/link-2y", icon: <TbError404 size={20} /> },
        ]
    },
    {
        label: "No Link 3",
        key: "test3",
        icon: <TbError404 size={20} />,
        children: [
            { label: "Temp 1", key: "/link-3x", icon: <TbError404 size={20} /> },
            { label: "Temp 2", key: "/link-3y", icon: <TbError404 size={20} /> },
        ]
    },
    {
        label: "No Link 4",
        key: "test4",
        icon: <TbError404 size={20} />,
        children: [
            { label: "Temp 1", key: "/link-4x", icon: <TbError404 size={20} /> },
            { label: "Temp 2", key: "/link-4y", icon: <TbError404 size={20} /> },
        ]
    },
    {
        label: "No Link 5",
        key: "test35",
        icon: <TbError404 size={20} />,
        children: [
            { label: "Temp 1", key: "/link-5x", icon: <TbError404 size={20} /> },
            { label: "Temp 2", key: "/link-5y", icon: <TbError404 size={20} /> },
        ]
    },
    {
        label: "No Link 6",
        key: "test36",
        icon: <TbError404 size={20} />,
        children: [
            { label: "Temp 1", key: "/link-6x", icon: <TbError404 size={20} /> },
            { label: "Temp 2", key: "/link-6y", icon: <TbError404 size={20} /> },
        ]
    },
    {
        label: "No Link 7",
        key: "test37",
        icon: <TbError404 size={20} />,
        children: [
            { label: "Temp 1", key: "/link-7x", icon: <TbError404 size={20} /> },
            { label: "Temp 2", key: "/link-7y", icon: <TbError404 size={20} /> },
        ]
    },

];

// 3) Recursive flatten (works to any depth, preserves all fields)
export function flattenMenuItems(
    items: MenuConfigItem[]
): MenuConfigItem[] {
    return items.reduce<MenuConfigItem[]>((acc, item) => {
        // always include the parent node
        acc.push({ ...item, children: undefined });
        // then, if there are children, recurse
        if (item.children) {
            acc.push(...flattenMenuItems(item.children));
        }
        return acc;
    }, []);
}

export const menuItems = flattenMenuItems(menuConfig);
export const menuData = menuConfig;
