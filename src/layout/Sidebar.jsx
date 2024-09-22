import React, { useState } from 'react';
import { Button, Divider, Layout, Menu, Space, theme } from 'antd';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ButtonElm, OverlayLoading } from '../components';
import { scrollToTop } from '../utils/helpers';
import { useLogOut } from '../apis/authApi';
import { themeData } from '../redux/storage/action';
import { logoImg, logoMini } from '../assets';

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
    const dispatch = useDispatch();
    const location = useLocation();

    const {
        token: {
            colorBgContainer,
            boxShadow,
            borderRadiusLG,
            boxShadowSecondary
        }
    } = theme.useToken();


    const lightTheme = useSelector((state) => state.storageReducer.lightTheme);

    const { mutate: logOutMutate, isPending } = useLogOut();

    const [selectedKey, setSelectedKey] = useState(
        () => sessionStorage.getItem('selectedMenuKey') || location.pathname
    );

    const [collapsed, setCollapsed] = useState(false);

    const handleMenuClick = ({ key }) => {
        setSelectedKey(key);
        sessionStorage.setItem('selectedMenuKey', key);
        navigate(key);
        scrollToTop();
    };

    const handleLogout = () => {
        logOutMutate()
    }

    const handleTheme = () => {
        if (lightTheme) { dispatch(themeData(false)) }
        else (dispatch(themeData(true)))
    }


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
                    onCollapse={setCollapsed}
                    trigger={null}
                    theme={lightTheme ? "light" : "dark"}
                >
                    <div className="px-4 h-[10%] w-full text-center relative">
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
                    <Divider style={{ margin: 0, height: "1%" }} />
                    <Menu
                        theme={lightTheme ? "light" : "dark"}
                        selectedKeys={[selectedKey]}
                        mode="inline"
                        items={items}
                        onClick={handleMenuClick}
                        className='h-[89%]'
                    />
                </Sider>
                <Layout style={layoutStyle}>
                    <div>
                        <Header
                            className='sticky z-20 top-3 mx-7 mb-10 mt-3 pl-0 flex justify-between items-center'
                            style={{
                                background: colorBgContainer,
                                boxShadow: boxShadow,
                                borderRadius: borderRadiusLG,
                            }}
                        >
                            <Button
                                type="text"
                                icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
                                onClick={() => setCollapsed(!collapsed)}
                                style={{
                                    fontSize: '16px',
                                    width: 64,
                                    height: 64,
                                }}
                            />
                            <Space align="center">
                                <ButtonElm
                                    type={"default"}
                                    onClick={handleTheme}
                                >Theme
                                </ButtonElm>

                                <ButtonElm
                                    type={"default"}
                                    onClick={handleLogout}
                                    variants={{ color: "none", flexCenter: true }}
                                >
                                    <FiLogOut />
                                    <div>Logout</div>
                                </ButtonElm>
                            </Space>
                        </Header>

                        <Layout
                            className='mx-7 bg-transparent'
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
        </>
    );
};

export default Sidebar;
/**
     style={{
        background: colorBgContainer,
        boxShadow: boxShadow,
        borderRadius: borderRadiusLG
    }}
 */