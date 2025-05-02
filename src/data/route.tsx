import type { ReactNode } from 'react';
import { MdEmail } from "react-icons/md";
import { IoAppsSharp, IoHomeSharp } from "react-icons/io5";
import { CiViewTable } from 'react-icons/ci';
import { FaFolder, FaLock, FaWpforms } from 'react-icons/fa';

export interface MenuConfigItem {
    label: string;
    key: string;
    icon: ReactNode;
    children?: MenuConfigItem[];
}

export const menuConfig: MenuConfigItem[] = [
    { label: "Dashboard", key: "/", icon: <IoHomeSharp size={20} /> },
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
        label: "Pages",
        key: "pages",
        icon: <FaFolder size={20} />,
        children: [
            { label: "Table", key: "/pages/table", icon: <CiViewTable size={20} /> },
            { label: "Form", key: "/pages/forms", icon: <FaWpforms size={20} /> },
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
