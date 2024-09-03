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
import { ButtonElm, OverlayLoading } from '../components';
import { Outlet, useNavigate } from 'react-router-dom';
import { scrollToTop } from '../utils/helpers';
import { useLogOut } from '../apis/authApi';

const { Header, Content, Footer, Sider } = Layout;


const siderStyle = {
    overflow: 'auto',
    height: '100vh',
    scrollbarWidth: 'thin',
    scrollbarColor: 'unset',
};

const contentStyle = {
    overflow: 'auto',
    height: '90vh',
    scrollbarWidth: 'thin',
    scrollbarColor: 'unset',
};

const footerStyle = {
    // overflow: 'auto',
    // height: '10vh',
    // scrollbarWidth: 'thin',
    // scrollbarColor: 'unset',
    textAlign: "center",
    margin: 0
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
    getItem('Artists Management', '/artists-management', <GoPersonFill />),
    getItem('Support', '/support', <BiSupport />),
    getItem('Settings', '/settings', <FaScrewdriverWrench />),
];

const Sidebar = () => {

    const navigate = useNavigate();

    const { mutate: logOutMutate, isPending } = useLogOut();

    const [selectedKey, setSelectedKey] = useState(
        () => sessionStorage.getItem('selectedMenuKey') || '/'
    );

    const [collapsed, setCollapsed] = useState(false);
    const {
        token: { colorBgContainer },
    } = theme.useToken();

    const handleMenuClick = ({ key }) => {
        setSelectedKey(key);
        sessionStorage.setItem('selectedMenuKey', key);
        navigate(key);
        scrollToTop();
    };

    const handleLogout = () => {
        logOutMutate()
    }

    return (
        <>
            {(isPending) &&
                <OverlayLoading />
            }

            <Layout style={{ minHeight: '100vh' }}>
                <Sider
                    width={210}
                    style={siderStyle}
                    collapsible
                    collapsed={collapsed}
                    onCollapse={setCollapsed}
                    theme={"light"}
                >
                    <div className='px-4 h-[10vh] text-center'>
                        <img
                            src={logoImg}
                            className='w-full h-full object-contain' alt="Ola Ticket"
                        />
                    </div>
                    <Menu
                        theme={"light"}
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
                                type={"default"}
                                onClick={handleLogout}
                                variants={{ color: "none", flexCenter: true }}
                            >
                                <FiLogOut />
                                <div>Logout</div>
                            </ButtonElm>
                        </Space>
                    </Header>

                    <Layout >
                        <div style={contentStyle}>
                            <Content className='h-fit'>
                                <Outlet />
                            </Content>
                            <Footer style={footerStyle} >
                                Ola Ticket 2024 © AusnepIT Solutions.
                            </Footer>
                        </div>
                    </Layout>


                </Layout>
            </Layout>
        </>
    );
};

export default Sidebar;
