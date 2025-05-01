import React, { Suspense, useEffect, useState } from 'react';
import { Divider, Layout, Menu, MenuProps, theme } from 'antd';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { IoAppsSharp, IoHomeSharp } from "react-icons/io5";
import { TbMessageFilled } from "react-icons/tb";
import { scrollToTop } from '../utils/helpers';
import { useAppSelector } from '../redux/store';
import { MdEmail } from "react-icons/md";
import SuspenseLoading from '../components/Loading/SuspenseLoading';
import { CiViewTable } from 'react-icons/ci';
import { FaFolder, FaWpforms } from 'react-icons/fa';

const { Sider } = Layout;

const ResponsiveNav = () => {

    const navigate = useNavigate();
    const location = useLocation();

    const {
        token: { colorBgLayout, colorText, colorBgBlur }
    } = theme.useToken();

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
        {
            label: "Applications", key: "applications", icon: <IoAppsSharp size={20} />,
            children: [
                { label: "Mail", key: "/applications/mail", icon: <MdEmail size={20} />, },
            ]
        },
        {
            label: "Pages", key: "pages", icon: <FaFolder size={20} />,
            children: [
                { label: "Table", key: "/pages/table", icon: <CiViewTable size={20} />, },
                { label: "Form", key: "/pages/forms", icon: <FaWpforms size={20} />, }
            ]
        },
    ];

    const items = menuData.map((item) =>
        getItem(item.label, item.key, item.icon, item.children)
    );

    const items2 = menuData.map((item) =>
        getItem(
            <div className="pb-2 flex flex-col gap-1 justify-center items-center">
                {React.cloneElement(item.icon as React.ReactElement)}
                <div className="text-xs font-normal">{item.label}</div>
            </div>,
            item.key,
            null,
            item.children
        )
    );


    const handleMenuClick = ({ key }: { key: string }) => {
        setSelectedKey(key);
        sessionStorage.setItem('selectedMenuKey', key);
        navigate(key);
        scrollToTop();
    };

    return (
        <Layout>
            <Sider
                style={{
                    overflow: 'auto',
                    height: '100vh',
                    position: 'sticky',
                    top: 0,
                    scrollbarWidth: "thin",
                    backgroundColor: colorBgBlur,
                }}
                collapsible
                collapsed={collapsed}
                className={`!hidden md:!block [color-scheme:light] dark:[color-scheme:dark] `}
                trigger={null}
                theme={"light"}
            >
                <div
                    style={{
                        borderColor: 'transparent',
                        color: colorText,
                        backgroundColor: "transparent"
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
                    <TbMessageFilled
                        className={`px-4 absolute top-0 left-0 w-full h-full object-contain transition-all duration-300 ${collapsed ? 'opacity-0 scale-50' : 'opacity-100 scale-100'}`}
                    />
                    {/* <img
                            src={logoImg}
                            className={`px-4 absolute top-0 left-0 w-full h-full object-contain transition-all duration-300 ${collapsed ? 'opacity-0 scale-50' : 'opacity-100 scale-100'}`}
                            alt="Ola Ticket"
                        /> */}
                </div>
                <Divider style={{ margin: 0, borderColor: "transparent" }} />
                <Menu
                    theme={"light"}
                    selectedKeys={[selectedKey]}
                    mode="inline"
                    items={items}
                    onClick={handleMenuClick}
                    className='full-height'
                    style={{
                        backgroundColor: "transparent",
                        borderColor: "transparent"
                    }}
                />
            </Sider>


            <div className='w-0 findMe flex-grow !min-h-screen'>
                <Suspense fallback={<SuspenseLoading />}>
                    <Outlet />
                </Suspense>

                <nav
                    style={{ borderColor: colorBgLayout }}
                    className='md:!hidden !mt-auto h-fit border-t flex justify-between items-center sticky bottom-0'
                >
                    <Menu
                        mode="horizontal"
                        defaultSelectedKeys={['/']}
                        selectedKeys={[selectedKey]}
                        onClick={handleMenuClick}
                        items={items2}
                        style={{ scrollbarWidth: "thin" }}
                        className={`justify-center flex-1 items-center !pt-2 max-w-screen kokoko [color-scheme:light] dark:[color-scheme:dark] `}
                    />
                </nav>
            </div>

        </Layout>
    );
};

export default ResponsiveNav;


// const TestComp = () => {
//     const {
//         token: {
//             colorBorderSecondary,
//             colorBgLayout,
//             colorText,
//             colorBgBlur,
//             colorBgBase,
//             colorBgContainer,
//             colorBgContainerDisabled,
//             colorBgElevated,
//             colorBgMask,
//             colorBgSolid,
//             colorBgSolidActive,
//             colorBgSolidHover,
//             colorBgSpotlight,
//             colorBgTextActive,
//             colorBgTextHover,
//             colorBorder,
//             colorBorderBg,
//             colorError,
//             colorErrorActive,
//             colorErrorBg,
//             colorErrorBgActive,
//             colorErrorBgFilledHover,
//             colorErrorBgHover,
//             colorErrorBorder,
//             colorErrorBorderHover,
//             colorErrorHover,
//             colorErrorOutline,
//             colorErrorText,
//             colorErrorTextActive,
//             colorErrorTextHover,
//             colorFill,
//             colorFillAlter,
//             colorFillContent,
//             colorFillContentHover,
//             colorFillQuaternary,
//             colorFillSecondary,
//             colorFillTertiary,
//             colorHighlight,
//             colorIcon,
//             colorIconHover,
//             colorInfo,
//             colorInfoActive,
//             colorInfoBg,
//             colorInfoBgHover,
//             colorInfoBorder,
//             colorInfoBorderHover,
//             colorInfoHover,
//             colorInfoText,
//             colorInfoTextActive,
//             colorInfoTextHover,
//             colorLink,
//             colorLinkActive,
//             colorLinkHover,
//             colorPrimary,
//             colorPrimaryActive,
//             colorPrimaryBg,
//             colorPrimaryBgHover,
//             colorPrimaryBorder,
//             colorPrimaryBorderHover,
//             colorPrimaryHover,
//             colorPrimaryText,
//             colorPrimaryTextActive,
//             colorPrimaryTextHover,
//             colorSplit,
//             colorSuccess,
//             colorSuccessActive,
//             colorSuccessBg,
//             colorSuccessBgHover,
//             colorSuccessBorder,
//             colorSuccessBorderHover,
//             colorSuccessHover,
//             colorSuccessText,
//             colorSuccessTextActive,
//             colorSuccessTextHover,
//             colorTextBase,
//             colorTextDescription,
//             colorTextDisabled,
//             colorTextHeading,
//             colorTextLabel,
//             colorTextLightSolid,
//             colorTextPlaceholder,
//             colorTextQuaternary,
//             colorTextSecondary,
//             colorTextTertiary,
//             colorWarning,
//             colorWarningActive,
//             colorWarningBg,
//             colorWarningBgHover,
//             colorWarningBorder,
//             colorWarningBorderHover,
//             colorWarningHover,
//             colorWarningOutline,
//             colorWarningText,
//             colorWarningTextActive,
//             colorWarningTextHover,
//             colorWhite
//         }
//     } = theme.useToken();
//     return (
//         <div className='test'>
//             <div>test</div>
//         </div>
//     )
// };