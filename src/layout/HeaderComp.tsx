import { Outlet } from 'react-router-dom'
import {
    MenuFoldOutlined,
    MenuUnfoldOutlined,
} from '@ant-design/icons';
import { FiLogOut } from "react-icons/fi";
import { IoSettingsOutline } from 'react-icons/io5'
import { Drawer, Layout, Space, Switch, theme, Typography } from 'antd'
import { useAppDispatch, useAppSelector } from '../redux/store';
import { menuCollapse, toggleTheme } from '../redux/slices/storageSlice';
import { SetStateAction, Suspense, useState } from 'react';
import { TbMessageFilled } from 'react-icons/tb';
import { ButtonElm } from '../components/Button/ButtonElm';
import SuspenseLoading from '../components/Loading/SuspenseLoading';


const { Title } = Typography;
const { Content, Header } = Layout;

const HeaderComp = () => {

    const dispatch = useAppDispatch();
    const {
        token: {
            colorBgContainer,
            boxShadowTertiary,
            borderRadiusLG,
            colorBorderSecondary
        }
    } = theme.useToken();

    const [open, setOpen] = useState(false);

    const collapsed = useAppSelector((state) => state.storageSlice.collapse);

    const [navStick, setNavStick] = useState(() => {
        const savedNavStick = localStorage.getItem('navStick');
        return savedNavStick === "true" ? true : false;
    });

    const handleOpenDrawer = () => {
        setOpen(true)
    };

    return (
        <>
            <Header
                className={`${navStick ? 'sticky top-0' : ""} border-b z-20 !pl-0 !pr-0 flex justify-between items-center`}
                style={{
                    background: colorBgContainer,
                    boxShadow: navStick ? boxShadowTertiary : 'none',
                    borderColor: navStick ? 'transparent' : colorBorderSecondary,
                }}
            >
                <ButtonElm
                    className='!hidden md:!block'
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
                    className='md:!hidden'
                    type="text"
                    icon={<TbMessageFilled size={20} />}
                    onClick={() => dispatch(menuCollapse(!collapsed))}
                    style={{
                        fontSize: '16px',
                        width: 64,
                        height: 64,
                    }}
                />
                <ButtonElm
                    type={"text"}
                    onClick={handleOpenDrawer}
                    aria-label='Settings'
                    style={{
                        fontSize: '16px',
                        width: 64,
                        height: 64,
                    }}
                ><IoSettingsOutline size={20} />
                </ButtonElm>

            </Header>

            <Layout
                className='bg-transparent'
                style={{
                    borderRadius: borderRadiusLG
                }}
            >
                <Content className='h-fit' >
                    <Suspense fallback={<SuspenseLoading />}>
                        <Outlet />
                    </Suspense>
                </Content>
            </Layout>

            <SettingDrawer
                open={open}
                setOpen={setOpen}
                navStick={navStick}
                setNavStick={setNavStick}
            />
        </>
    )
}

export default HeaderComp



interface SettingDrawerProps {
    open: boolean;
    setOpen: React.Dispatch<SetStateAction<boolean>>
    navStick: boolean;
    setNavStick: React.Dispatch<SetStateAction<boolean>>
}

const SettingDrawer: React.FC<SettingDrawerProps> = ({
    open,
    setOpen,
    navStick,
    setNavStick
}) => {

    const dispatch = useAppDispatch();
    const lightTheme = useAppSelector((state) => state.storageSlice.lightTheme);

    const onClose = () => {
        setOpen(false);
    };

    const handleTheme = (checked: boolean) => {
        dispatch(toggleTheme(!checked));
    };

    const handleNav = (checked: boolean) => {
        setNavStick(checked);
        localStorage.setItem('navStick', checked ? "true" : "false");
    };

    const handleLogout = () => {
        console.log('Logout');
    };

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
                        className='flex justify-center items-center gap-2'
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
