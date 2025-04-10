import { Outlet } from 'react-router-dom'
import {
    MenuFoldOutlined,
    MenuUnfoldOutlined,
    SettingOutlined,
} from '@ant-design/icons';
import { FiLogOut } from "react-icons/fi";
import { IoSettingsOutline } from 'react-icons/io5'
import { Avatar, Badge, Drawer, FloatButton, Layout, List, message, Skeleton, Space, Switch, theme, Tooltip, Typography } from 'antd'
import { useAppDispatch, useAppSelector } from '../redux/store';
import { menuCollapse, toggleTheme, updateLatestNotification } from '../redux/slices/storageSlice';
import { SetStateAction, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { TbMessageFilled } from 'react-icons/tb';
import { FaBell } from "react-icons/fa";
import { ButtonElm } from '../components/Button/ButtonElm';
import SuspenseLoading from '../components/Loading/SuspenseLoading';
import { notificationPageSize, NotificationType, useGetNotification } from '../apis/siteDataApi';
import dayjs from 'dayjs';
import advancedFormat from 'dayjs/plugin/advancedFormat'
import relativeTime from 'dayjs/plugin/relativeTime';
import updateLocale from 'dayjs/plugin/updateLocale';
import { FloatPinNav, FloatTheme } from '../components/FloatButtonElm/FloatButtonElm';

dayjs.extend(advancedFormat);
dayjs.extend(relativeTime);
dayjs.extend(updateLocale);

dayjs.updateLocale('en', {
    relativeTime: {
        future: 'in %s',
        past: '%s',
        s: '%d sec',  // seconds
        m: '1 min',  // a minute
        mm: '%d min',  // minutes
        h: '1 hr',  // an hour
        hh: '%d hr',  // hours
        d: '1 day',  // a day
        dd: '%d days',  // days
        M: '1 mon',  // a month
        MM: '%d mon',  // months
        y: '1 yr',  // a year
        yy: '%d yr',  // years
    },
});

const { Title } = Typography;
const { Content, Header } = Layout;

const HeaderComp = () => {

    const dispatch = useAppDispatch();
    const {
        token: {
            colorBgContainer,
            boxShadowTertiary,
            borderRadiusLG,
            colorBorderSecondary,
        }
    } = theme.useToken();

    const [openSettings, setOpenSettings] = useState(false);

    const collapsed = useAppSelector((state) => state.storageSlice.collapse);
    const navStick = useAppSelector((state) => state.storageSlice.navStick);

    const handleOpenSettingsDrawer = () => {
        setOpenSettings(true)
    };



    return (
        <>
            <FloatButton.Group
                trigger="hover"
                type="primary"
                style={{ insetInlineEnd: 24 }}
                icon={<SettingOutlined />}
            >
                <FloatPinNav />
                <FloatTheme />
            </FloatButton.Group>

            <Header
                className={`${navStick ? 'sticky top-0' : ""} border-b z-20 !pl-0 !pr-4 flex justify-between items-center`}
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
                        width: 64,
                        height: 64,
                    }}
                />
                <ButtonElm
                    className='md:!hidden'
                    type="text"
                    icon={<TbMessageFilled size={20} />}
                    // onClick={() => dispatch(menuCollapse(!collapsed))}
                    style={{
                        width: 64,
                        height: 64,
                    }}
                />

                <div className='flex justify-center items-center'>
                    <ButtonElm
                        className='hover:!bg-transparent'
                        type={"text"}
                        onClick={handleOpenSettingsDrawer}
                        aria-label='Settings'
                    ><IoSettingsOutline size={20} />
                    </ButtonElm>

                    <Notification />
                </div>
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
                openSettings={openSettings}
                setOpenSettings={setOpenSettings}
            />

        </>
    )
}

export default HeaderComp


interface SettingDrawerProps {
    openSettings: boolean;
    setOpenSettings: React.Dispatch<SetStateAction<boolean>>;
}

const SettingDrawer: React.FC<SettingDrawerProps> = ({
    openSettings,
    setOpenSettings
}) => {

    const dispatch = useAppDispatch();
    const lightTheme = useAppSelector((state) => state.storageSlice.lightTheme);

    const onClose = () => {
        setOpenSettings(false);
    };

    const handleTheme = (checked: boolean) => {
        dispatch(toggleTheme(!checked));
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
            open={openSettings}
            destroyOnClose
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
                kok
            </div>


        </Drawer>
    );
};


const Notification = () => {

    const dispatch = useAppDispatch();

    const [openNotifications, setOpenNotifications] = useState(false);

    const { data } = useGetNotification({
        pageParams: {
            page: 0,
        }
    });
    const notifications = useMemo(() => data?.pages.flatMap((page) => page.data) || [], [data]);
    const latestNotify = useAppSelector(state => state.storageSlice.latestNotification);
    /**
     * keep track of the time and id of the latest notification seen by the user in local
     * since the data array is sorted with time, track the unread ones from data[0] to data[id]
     * which will be the count. once the notification icon is clicked,
     * reset the count, update latest notification's time and id with data[0]
     * 
     * the total data fetched per run is 25; with overflow as 24;
     * thus, the max possible seaerch steps is 25 if latestNotify is null so no need for binary search
     */
    const count = useMemo(() => {
        let count = 0;
        if (!latestNotify.id && !latestNotify.time) {
            for (let i = 0; i < notifications.length; i++) {
                if (!notifications[i].isRead) { count++ }
            }
        } else {
            for (let i = 0; i < notifications.length; i++) {
                if (notifications[i].id === latestNotify.id) { break; }
                if (!notifications[i].isRead) { count++; }
            }
        }
        return count;
    }, [latestNotify.id, latestNotify.time, notifications]);



    const onOpen = () => {
        setOpenNotifications(true);
        dispatch(updateLatestNotification({
            id: notifications[0].id,
            time: notifications[0].lastActive
        }));
    };

    return (
        <>
            <ButtonElm
                onClick={onOpen}
                className='hover:!bg-transparent'
                type={"text"}
                aria-label='Notifications'
                title='Notifications'
            >
                <Badge count={count} overflowCount={notificationPageSize - 1}>
                    <FaBell size={20} />
                </Badge>
            </ButtonElm>

            <NotificationDrawer
                openNotifications={openNotifications}
                setOpenNotifications={setOpenNotifications}
            />
        </>
    )
}

interface NotificationDrawer {
    openNotifications: boolean;
    setOpenNotifications: React.Dispatch<SetStateAction<boolean>>;
}

const NotificationDrawer: React.FC<NotificationDrawer> = ({
    openNotifications,
    setOpenNotifications
}) => {

    const {
        token: {
            colorBorder,
        }
    } = theme.useToken();

    const loadMoreRef = useRef<HTMLDivElement | null>(null);

    const {
        data,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
        isPending
    } = useGetNotification({
        pageParams: {
            page: 0,
        }
    });
    const notifications = data?.pages.flatMap((page) => page.data) || [];

    const handleNotificationClick = (notification: NotificationType) => {
        console.log('Notification clicked:', notification);
        message.info("Mewo!")
    };

    const onClose = () => {
        setOpenNotifications(false);
    };

    useEffect(() => {
        if (!loadMoreRef.current || !hasNextPage) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && hasNextPage && !isFetchingNextPage) {
                    fetchNextPage();
                }
            },
            { root: null, rootMargin: "0px", threshold: 0 }
        );
        const target = loadMoreRef.current;
        observer.observe(target);
        return () => observer.unobserve(target);
    }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

    return (
        <Drawer
            title={<span className='text-xl'>Notifications</span>}
            placement="right"
            size={"default"}
            onClose={onClose}
            open={openNotifications}
            footer={null}
            width={500}
            destroyOnClose
            styles={{ body: { padding: 0 } }}
            classNames={{ body: `[color-scheme:light] dark:[color-scheme:dark]` }}
        >
            <List
                style={{ borderColor: colorBorder }}
                dataSource={notifications}
                itemLayout="horizontal"
                loading={isPending}
                renderItem={(item) => (
                    <List.Item
                        onClick={() => handleNotificationClick(item)}
                        style={{ padding: '0.5rem 1rem' }}
                        className={`${item.isRead ? "" : "bg-colorPrimary/5"} w-full !flex cursor-pointer py hover:bg-colorPrimary/15 duration-200`}
                    >
                        <List.Item.Meta
                            avatar={
                                <div className="relative">
                                    <Avatar size={45} src={'https://i.pravatar.cc/300?img=40'} alt={"notificatoin"} />
                                </div>
                            }
                            title={
                                <Tooltip title={item.title}>
                                    <span className="font-medium line-clamp-1">{item.title}</span>
                                </Tooltip>
                            }
                            description={<span className="line-clamp-1">{dayjs(item.lastActive).fromNow()} ago</span>}
                        />
                    </List.Item>
                )}
            />
            <div ref={loadMoreRef} >
                {isFetchingNextPage &&
                    <div className="px-4 pt-4">
                        <Skeleton avatar paragraph={{ rows: 0 }} active />
                    </div>
                }
            </div>
        </Drawer>
    );
};

{/* <Dropdown
        trigger={['click']}
        dropdownRender={() => (
            <div
                style={{
                    boxShadow: boxShadowSecondary,
                    backgroundColor: colorBgContainer,
                    borderColor: colorBorder
                }}
                className='rounded-xl border overflow-hidden'
            >
                <List
                    style={{ scrollbarWidth: "thin" }}
                    dataSource={notifications}
                    itemLayout="horizontal"
                    loading={isPending}
                    renderItem={(item) => (
                        <List.Item
                            onClick={() => handleNotificationClick(item)}
                            style={{ padding: '0.5rem 1rem' }}
                            className={`!flex cursor-pointer py w-80 hover:bg-colorPrimary/10  duration-200`}
                        >
                            <Skeleton avatar title={false} loading={isPending} active>
                                <List.Item.Meta
                                    avatar={
                                        <div className="relative">
                                            <Avatar size={45} src={'https://i.pravatar.cc/300?img=40'} alt={"notificatoin"} />
                                        </div>
                                    }
                                    title={<span className="font-medium line-clamp-1">{item.title}</span>}
                                    description={<span className="line-clamp-1">{dayjs(item.lastActive).fromNow()} ago</span>}
                                />
                            </Skeleton>
                        </List.Item>
                    )}
                />
            </div>
        )}
    >
        <ButtonElm
            className='hover:!bg-transparent'
            type={"text"}
            aria-label='Notifications'
            title='Notifications'
        >
            <Badge count={notifications.length} overflowCount={99}>
                <FaBell size={20} />
            </Badge>
        </ButtonElm>
    </Dropdown> */}