import React, { useState } from 'react';
import { Layout, Menu, Space, theme } from 'antd';
import { logoImg } from '../assets';
import { IoHomeSharp } from "react-icons/io5";
import { FaTicketSimple } from "react-icons/fa6";
import { PiListChecks } from "react-icons/pi";
import { FaBell } from "react-icons/fa";
import { GoPersonFill } from "react-icons/go";
import { BiSupport } from "react-icons/bi";
import { FaScrewdriverWrench } from "react-icons/fa6";
import { FiLogOut } from "react-icons/fi";
import { ButtonElm } from '../components';
import { Outlet, useNavigate } from 'react-router-dom';
import { scrollToTop } from '../utils/helpers';

const { Header, Content, Footer, Sider } = Layout;

const appTheme = 'light';

const siderStyle = {
    overflow: 'auto',
    height: '93vh',
    scrollbarWidth: 'thin',
    scrollbarColor: 'unset',
};

const layoutRightStyle = {
    overflow: 'auto',
    height: '60vh',
    scrollbarWidth: 'thin',
    scrollbarColor: 'unset',
};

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
    getItem('Support', '/support', <BiSupport />),
    getItem('Settings', '/settings', <FaScrewdriverWrench />),
    getItem('Artists 1', '/artists-management', <GoPersonFill />),
];

const Sidebar = () => {
    const navigate = useNavigate();

    const [selectedKey, setSelectedKey] = useState(
        () => localStorage.getItem('selectedMenuKey') || '/'
    );

    const [collapsed, setCollapsed] = useState(false);
    const {
        token: { colorBgContainer, colorText, borderRadiusLG },
    } = theme.useToken();

    const handleMenuClick = ({ key }) => {
        setSelectedKey(key);
        localStorage.setItem('selectedMenuKey', key);
        navigate(key);
        scrollToTop();
    };

    return (
        <Layout style={{ minHeight: '100vh' }}>
            <Sider
                width={210}
                style={siderStyle}
                collapsible
                collapsed={collapsed}
                onCollapse={setCollapsed}
                theme={appTheme}
            >
                <div style={{ padding: '16px', textAlign: 'center' }}>
                    <img
                        src={logoImg}
                        className='w-full object-contain' alt="OlaTicket"
                    />
                </div>
                <Menu
                    theme={appTheme}
                    selectedKeys={[selectedKey]}
                    mode="inline"
                    items={items}
                    onClick={handleMenuClick}
                />
            </Sider>

            <Layout>
                <Header
                    className='h-[10vh] flex justify-end items-center'
                    style={{
                        background: colorBgContainer,
                        padding: '0 24px',
                    }}
                >
                    <Space align="center">
                        <ButtonElm
                            onClick={() => console.log("Logout Clicked")}
                            variants={{ color: 'none', flexCenter: true }}
                        >
                            <FiLogOut />
                            <div style={{ color: colorText }}>Logout</div>
                        </ButtonElm>
                    </Space>
                </Header>

                <Layout style={layoutRightStyle}>
                    <Content style={{ margin: '24px 16px 0', overflow: 'initial' }}>
                        <div
                            style={{
                                padding: 24,
                                background: colorBgContainer,
                                borderRadius: borderRadiusLG,
                            }}
                        >
                            <Outlet />
                        </div>
                    </Content>
                </Layout>

                <Footer style={{ textAlign: 'center' }}>
                    Ola Ticket 2024 © AusnepIT Solutions.
                </Footer>
            </Layout>
        </Layout>
    );
};

export default Sidebar;
