import React, { Suspense, useEffect, useState } from 'react';
import { Divider, Layout, Menu, MenuProps, theme } from 'antd';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { InboxImg, } from '../assets';
import { IoHomeSharp } from "react-icons/io5";
import { TbMessageFilled } from "react-icons/tb";
import { scrollToTop } from '../utils/helpers';
import { useAppSelector } from '../redux/store';
import { RiWechatChannelsLine } from "react-icons/ri";
import { MdEmail } from "react-icons/md";
import SuspenseLoading from '../components/Loading/SuspenseLoading';

const { Sider } = Layout;


const ResponsiveNav = () => {

    const navigate = useNavigate();
    const location = useLocation();

    const {
        token: { colorBorderSecondary, colorBgLayout, colorText }
    } = theme.useToken();


    const lightTheme = useAppSelector((state) => state.storageSlice.lightTheme);

    const [selectedKey, setSelectedKey] = useState<string>(
        () => sessionStorage.getItem('selectedMenuKey') || location.pathname
    );

    useEffect(() => {
        setSelectedKey(location.pathname);
    }, [location.pathname]);


    const collapsed = useAppSelector((state) => state.storageSlice.collapse);

    type MenuItem = Required<MenuProps>['items'][number];

    function getItem(
        label: React.ReactNode,
        key: React.Key,
        icon?: React.ReactNode,
        children?: MenuItem[],
        type?: 'group',
    ) {
        return {
            key,
            icon,
            children,
            label,
            type
        } as MenuItem;
    }


    const menuData = [
        { label: "Dashboard", key: "/", icon: <IoHomeSharp size={20} /> },
        { label: "Chat", key: "/inbox", icon: <TbMessageFilled size={20} /> },
        { label: "Mail", key: "/mail", icon: <MdEmail size={20} /> },
        { label: "Channels", key: "/channels", icon: <RiWechatChannelsLine size={20} /> },
    ];

    const items = menuData.map((item) =>
        getItem(item.label, item.key, item.icon)
    );

    const items2 = menuData.map((item) =>
        getItem(
            <div className="pb-2 flex flex-col gap-1 justify-center items-center">
                {React.cloneElement(item.icon as React.ReactElement)}
                <div className="text-xs font-normal">{item.label}</div>
            </div>,
            item.key
        )
    );


    const handleMenuClick = ({ key }: { key: string }) => {
        setSelectedKey(key);
        sessionStorage.setItem('selectedMenuKey', key);
        navigate(key);
        scrollToTop();
    };

    const siderStyle: React.CSSProperties = {
        overflow: 'auto',
        height: '100vh',
        position: 'sticky',
        top: 0,
        scrollbarWidth: "thin"
    };

    return (
        <Layout>
            <Sider
                style={siderStyle}
                collapsible
                collapsed={collapsed}
                className={`!hidden md:!block ${lightTheme ? "dark:[color-scheme:light]" : "dark:[color-scheme:dark]"} `}
                trigger={null}
                theme={lightTheme ? "light" : "dark"}
            >
                <div
                    style={{
                        borderColor: lightTheme ? colorBorderSecondary : 'transparent',
                        color: colorText
                    }}
                    className="border-r px-4 h-16 w-full text-center relative"
                >
                    {/* <img
                            src={logoMini}
                            className={`px-4 absolute top-0 left-0 w-full h-full object-contain transition-all duration-300 ${collapsed ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}
                            alt="Ola Ticket Mini"
                        /> */}
                    <TbMessageFilled
                        className={`px-4 absolute top-0 left-0 w-full h-full object-contain transition-all duration-300 ${collapsed ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}
                    />
                    <InboxImg
                        className={`px-4 absolute top-0 left-0 w-full h-full object-contain transition-all duration-300 ${collapsed ? 'opacity-0 scale-50' : 'opacity-100 scale-100'}`}
                    />
                    {/* <img
                            src={logoImg}
                            className={`px-4 absolute top-0 left-0 w-full h-full object-contain transition-all duration-300 ${collapsed ? 'opacity-0 scale-50' : 'opacity-100 scale-100'}`}
                            alt="Ola Ticket"
                        /> */}
                </div>
                <Divider style={{ margin: 0, }} />
                <Menu
                    theme={lightTheme ? "light" : "dark"}
                    selectedKeys={[selectedKey]}
                    mode="inline"
                    items={items}
                    onClick={handleMenuClick}
                    className='full-height'
                />
            </Sider>


            <Layout className='flex-grow !min-h-screen'>
                <Suspense fallback={<SuspenseLoading />}>
                    <Outlet />
                </Suspense>

                <nav
                    style={{ borderColor: colorBgLayout }}
                    className='md:!hidden !mt-auto h-fit border-t flex justify-between items-center sticky bottom-0'
                >
                    <Menu
                        theme={"light"}
                        mode="horizontal"
                        defaultSelectedKeys={['/']}
                        selectedKeys={[selectedKey]}
                        onClick={handleMenuClick}
                        items={items2}
                        style={{ scrollbarWidth: "thin" }}
                        className={`justify-center flex-1 items-center !pt-2 max-w-screen kokoko ${lightTheme ? "dark:![color-scheme:light]" : "dark:![color-scheme:dark]"}`}
                    />
                </nav>
            </Layout>

        </Layout>
    );
};

export default ResponsiveNav;

