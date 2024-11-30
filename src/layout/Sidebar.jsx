import { useEffect, useState } from 'react';
import { Button, Divider, Drawer, Layout, Menu, Space, Switch, theme, Tooltip, Typography } from 'antd';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ButtonElm, OverlayLoading } from '../components';
import { menuCollapse, themeData } from '../redux/storage/action';
import { IoSettingsOutline, IoHomeSharp } from "react-icons/io5";
import {
    MenuFoldOutlined,
    MenuUnfoldOutlined,
} from '@ant-design/icons';
import { FaScrewdriverWrench, FaChartLine, FaBox } from "react-icons/fa6";
import { PiChartPieSliceBold } from "react-icons/pi";
import { FaBell, FaBoxes, FaCalendarAlt, FaUserCircle } from "react-icons/fa";
import { GoPersonFill } from "react-icons/go";
import { BiSupport } from "react-icons/bi";
import { FiLogOut } from "react-icons/fi";
import { scrollToTop } from '../utils/helpers';


const { Title } = Typography;
const { Header, Content, Footer, Sider } = Layout;


const Sidebar = () => {

    const navigate = useNavigate();
    const location = useLocation();
    const dispatch = useDispatch();

    const {
        token: {
            colorBgContainer,
            boxShadow,
            borderRadiusLG,
            boxShadowSecondary,
            colorText
        }
    } = theme.useToken();

    const lightTheme = useSelector((state) => state.storageReducer.lightTheme);

    const isPending = false;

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
    const [open, setOpen] = useState(false)

    const handleOpenDrawer = () => {
        setOpen(true)
    }


    function getItem(label, key, icon, children) {
        return {
            key,
            icon,
            children,
            label: (
                <Tooltip title={collapsed ? '' : label} placement="right">
                    {label}
                </Tooltip>
            ),
        };
    }


    const items = [
        getItem('Dashboard', '/', <IoHomeSharp />),
        getItem('Sales Overview', '/sales-overview', <PiChartPieSliceBold />),
        getItem('Revenue Management', '/revenue-management', <FaChartLine />, [
            getItem('Monthly Revenue', '/revenue-management/monthly', <FaCalendarAlt />),
            getItem('Product Revenue', '/revenue-management/product', <FaBox />),
        ]),
        getItem('Customers', '/customers', <GoPersonFill />),
        getItem('Notifications', '/notifications', <FaBell />),
        getItem('Inventory Management', '/inventory-management', <FaBoxes />),
        getItem('Support', '/support', <BiSupport />),
        getItem('Settings', '/settings', <FaScrewdriverWrench />, [
            getItem('Profile', '/settings/profile', <FaUserCircle />),
        ]),
    ];




    const handleMenuClick = ({ key }) => {
        setSelectedKey(key);
        sessionStorage.setItem('selectedMenuKey', key);
        navigate(key);
        scrollToTop();
    };

    const siderStyle = {
        overflow: 'auto',
        height: '100vh',
        position: 'sticky',
        top: 0,
        color: colorText,
        scrollbarWidth: 'thin',
        boxShadow: boxShadowSecondary,
        borderRadius: borderRadiusLG,
    };

    const layoutStyle = {
        overflow: 'auto',
        scrollbarWidth: 'thin',
    };

    return (
        <>
            {(isPending) &&
                <OverlayLoading />
            }


            <Layout>
                <Sider
                    width={230}
                    style={siderStyle}
                    collapsible
                    collapsed={collapsed}
                    trigger={null}
                    theme={lightTheme ? "light" : "dark"}
                >
                    <div className="px-4 h-16 w-full text-center flex justify-center items-center relative">
                        {/* <img
                            src={logoMini}
                            className={`px-4 absolute top-0 left-0 w-full h-full object-contain transition-all duration-300 ${collapsed ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}
                            alt="Mini"
                        /> */}
                        <div className={`flex justify-center items-center px-4 absolute top-0 left-0 w-full h-full transition-all duration-300 ${collapsed ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`} >
                            <span className='text-4xl font-bold'>A</span>
                        </div>
                        {/* <img
                            src={logoImg}
                            className={`px-4 absolute top-0 left-0 w-full h-full object-contain transition-all duration-300 ${collapsed ? 'opacity-0 scale-50' : 'opacity-100 scale-100'}`}
                            alt="Main"
                        /> */}
                        <div className={`flex justify-center items-center px-4 absolute top-0 left-0 w-full h-full transition-all duration-300 ${collapsed ? 'opacity-0 scale-50' : 'opacity-100 scale-100'}`} >
                            <span className='text-4xl font-bold'>Analytics</span>
                        </div>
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


                <Layout className='flex-grow'>
                    <Header
                        className={`${navStick ? 'sticky top-3' : ""} z-20 mx-7 mb-3 mt-3 pl-0 pr-4 flex justify-between items-center`}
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

                    <Layout style={layoutStyle}>

                        <Layout
                            className='mx-7 bg-transparent hover:bgno'
                            style={{
                                borderRadius: borderRadiusLG
                            }}
                        >
                            <Content className='h-fit huhlala' >
                                <Outlet />
                            </Content>
                        </Layout>
                        <Footer className='text-center bg-transparent'>
                            <div>
                                © {new Date().getFullYear()} Keshab Chai |
                                <a
                                    href="https://github.com/ChaiKeshab"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-blue-500 hover:underline ml-1"
                                >
                                    GitHub
                                </a>
                            </div>
                        </Footer>

                        {/* </div> */}
                    </Layout>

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
    const navigate = useNavigate();
    const lightTheme = useSelector((state) => state.storageReducer.lightTheme);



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
        // navigate('/login')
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