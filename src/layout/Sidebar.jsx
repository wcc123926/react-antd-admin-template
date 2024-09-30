import React, { useEffect, useState } from 'react';
import { Button, Divider, Drawer, Layout, Menu, Space, Switch, theme } from 'antd';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ButtonElm, OverlayLoading } from '../components';
import { useLogOut } from '../apis/authApi';
import { menuCollapse, themeData } from '../redux/storage/action';
import { logoImg, logoMini } from '../assets';
import { IoSettingsOutline } from "react-icons/io5";
import {
    MenuFoldOutlined,
    MenuUnfoldOutlined,
} from '@ant-design/icons';
import { IoHomeSharp } from "react-icons/io5";
import { FaTicketSimple } from "react-icons/fa6";
import { FaScrewdriverWrench } from "react-icons/fa6";
import { PiListChecks } from "react-icons/pi";
import { FaBell } from "react-icons/fa";
import { GoPersonFill } from "react-icons/go";
import { BiSupport } from "react-icons/bi";
import { FiLogOut } from "react-icons/fi";
import Title from 'antd/es/typography/Title';


const { Header, Content, Footer, Sider } = Layout;


function getItem(label, key, icon, children) {
    return {
        key,
        icon,
        children,
        label,
    };
}

const items = [
    getItem('Dashboard', '/', <IoHomeSharp />),
    getItem('Events Management', '/events-management', <PiListChecks />),
    getItem('Tickets Management', '/tickets-management', <FaTicketSimple />),
    getItem('Mass Notification', 'sub1', <FaBell />, [
        getItem('Options', '/mass-notification/options'),
    ]),
    getItem('Artists Management', '/artists-management', <GoPersonFill />),
    getItem('Support', '/support', <BiSupport />),
    getItem('Settings', 'subSetting', <FaScrewdriverWrench />, [
        getItem('Profile', '/settings/profile', <FaScrewdriverWrench />),
    ]),
];

const Sidebar = () => {

    const navigate = useNavigate();
    const location = useLocation();
    const dispatch = useDispatch();

    const {
        token: {
            colorBgContainer,
            boxShadow,
            borderRadiusLG,
            boxShadowSecondary
        }
    } = theme.useToken();


    const lightTheme = useSelector((state) => state.storageReducer.lightTheme);

    const { isPending } = useLogOut();

    const [selectedKey, setSelectedKey] = useState(
        () => sessionStorage.getItem('selectedMenuKey') || location.pathname
    );

    useEffect(() => {
        setSelectedKey(location.pathname);
    }, [location.pathname]);


    const [navStick, setNavStick] = useState(() => {
        const savedNavStick = localStorage.getItem('navStick');
        return savedNavStick === "true" ? true : false;
    });

    const collapsed = useSelector((state) => state.storageReducer.collapse);
    // const [collapsed, setCollapsed] = useState(false);
    const [open, setOpen] = useState(false)

    const handleOpenDrawer = () => {
        setOpen(true)
    }

    const handleMenuClick = ({ key }) => {
        setSelectedKey(key);
        sessionStorage.setItem('selectedMenuKey', key);
        navigate(key);
    };

    const siderStyle = {
        overflow: 'auto',
        height: '100vh',
        scrollbarWidth: 'thin',
        boxShadow: boxShadowSecondary,
        borderRadius: borderRadiusLG,
    };

    const layoutStyle = {
        overflow: 'auto',
        height: '100vh',
        scrollbarWidth: 'thin',
    };

    return (
        <>
            {(isPending) &&
                <OverlayLoading />
            }
            <Layout>
                <Sider
                    width={210}
                    style={siderStyle}
                    collapsible
                    collapsed={collapsed}
                    trigger={null}
                    theme={lightTheme ? "light" : "dark"}
                >
                    <div className="px-4 h-16 w-full text-center relative">
                        <img
                            src={logoMini}
                            className={`px-4 absolute top-0 left-0 w-full h-full object-contain transition-all duration-300 ${collapsed ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}
                            alt="Ola Ticket Mini"
                        />
                        <img
                            src={logoImg}
                            className={`px-4 absolute top-0 left-0 w-full h-full object-contain transition-all duration-300 ${collapsed ? 'opacity-0 scale-50' : 'opacity-100 scale-100'}`}
                            alt="Ola Ticket"
                        />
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
                <Layout style={layoutStyle}>
                    <div>
                        <Header
                            className={`${navStick ? "sticky top-3" : ""} z-20 mx-7 mb-3 mt-3 pl-0 pr-4 flex justify-between items-center`}
                            style={{
                                background: colorBgContainer,
                                boxShadow: boxShadow,
                                borderRadius: borderRadiusLG,
                            }}
                        >
                            <Button
                                type="text"
                                icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
                                onClick={() => dispatch(menuCollapse(!collapsed))}
                                style={{
                                    fontSize: '16px',
                                    width: 64,
                                    height: 64,
                                }}
                            />
                            <ButtonElm
                                type={"text"}
                                variants={{ color: "none", class: "p-1" }}
                                onClick={handleOpenDrawer}
                            ><IoSettingsOutline size={20} />
                            </ButtonElm>
                        </Header>

                        <Layout
                            className='mx-7 bg-transparent hover:bgno'
                            style={{
                                borderRadius: borderRadiusLG
                            }}
                        >
                            <Content className='h-fit' >
                                <Outlet />
                            </Content>
                        </Layout>

                        <Footer className='text-center bg-transparent' >
                            Ola Ticket 2024 © AusnepIT Solutions.
                        </Footer>
                    </div>
                </Layout>

            </Layout>

            <SettingDrawer
                open={open}
                setOpen={setOpen}
                navStick={navStick}
                setNavStick={setNavStick}
            />
        </>
    );
};

export default Sidebar;


const SettingDrawer = ({
    open,
    setOpen,
    navStick,
    setNavStick
}) => {

    const dispatch = useDispatch();
    const lightTheme = useSelector((state) => state.storageReducer.lightTheme);

    const { mutate: logOutMutate } = useLogOut();

    const onClose = () => {
        setOpen(false);
    };

    const handleTheme = (checked) => {
        dispatch(themeData(!checked));
    }

    const handleNav = (checked) => {
        setNavStick(checked);
        localStorage.setItem('navStick', checked ? "true" : "false");
    };

    const handleLogout = () => {
        logOutMutate();
    }

    return (
        <Drawer
            title={<Title level={4} style={{ margin: 0 }}>Configure</Title>}
            placement="right"
            size={"default"}
            onClose={onClose}
            open={open}
            footer={
                <div className='flex justify-end items-center'>
                    <ButtonElm
                        type={"default"}
                        onClick={handleLogout}
                        variants={{ color: "none", flexCenter: true }}
                    >
                        <FiLogOut />
                        <div>Logout</div>
                    </ButtonElm>
                </div>
            }
        >
            <div className='grid grid-cols-2 gap-2'>
                <Space direction='vertical'>
                    <div className='font-medium text-lg'>Dark Theme</div>
                    <Switch
                        onChange={handleTheme}
                        checked={!lightTheme}
                    // checkedChildren={<MoonFilled className='text-base' />}
                    // unCheckedChildren={<SunFilled className='text-base' />}
                    />
                </Space>

                <Space direction='vertical'>
                    <div className='font-medium text-lg'>Navbar Fixed</div>
                    <Switch
                        onChange={handleNav}
                        checked={navStick}
                    />
                </Space>
            </div>


        </Drawer>
    );
};
/**
 * 
 antd TOUR, re-charts CHARTS
 */