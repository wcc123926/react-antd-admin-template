import { Outlet } from 'react-router-dom'
import {
    LogoutOutlined,
    MenuFoldOutlined,
    MenuUnfoldOutlined,
    UserOutlined,
} from '@ant-design/icons';
import { IoSettingsOutline } from 'react-icons/io5'
import { Avatar, Badge, Divider, Drawer, Dropdown, Layout, List, Skeleton, theme, Tooltip } from 'antd'
import { useAppDispatch, useAppSelector } from '../redux/store';
import { menuCollapse, updateLatestNotification } from '../redux/slices/storageSlice';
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
import { toggleSettingsDrawer } from '../redux/slices/tempSlice';
import BreadCrumbElm from './BreadCrumbElm';
import { useLogOut } from '../apis/authApi';
import MainFooter from './Footer/MainFooter';
import { useMessageAnt } from '../context/MessageContext';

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

const { Content, Header } = Layout;

const HeaderComp = () => {

    const dispatch = useAppDispatch();
    const {
        token: {
            colorBgContainer,
            boxShadowSecondary,
            colorBorderSecondary,
            borderRadius
        }
    } = theme.useToken();

    const collapsed = useAppSelector((state) => state.storageSlice.collapse);
    const navStick = useAppSelector((state) => state.themeSlice.navStick);

    const handleOpenSettingsDrawer = () => {
        dispatch(toggleSettingsDrawer(true))
    };

    return (
        <>
            <Header
                className={`${navStick ? 'sticky top-3' : ""} mt-3 z-20 !pl-2 !pr-4 flex justify-between items-center`}
                style={{
                    background: colorBgContainer,
                    boxShadow: navStick ? boxShadowSecondary : 'none',
                    borderColor: navStick ? 'transparent' : colorBorderSecondary,
                    borderRadius: borderRadius
                }}
            >
                <div className='flex flex-wrap justify-start items-center gap-3'>

                    <ButtonElm
                        className='!hidden md:!flex !h-full !justify-center !items-center !aspect-square'
                        type={"text"}
                        onClick={() => dispatch(menuCollapse(!collapsed))}
                        aria-label={collapsed ? "Expand Sidebar" : "Collapse Sidebar"}
                        title={collapsed ? "Expand Sidebar" : "Collapse Sidebar"}
                    >{collapsed ? <MenuUnfoldOutlined className='text-base' /> : <MenuFoldOutlined className='text-base' />}
                    </ButtonElm>
                    <BreadCrumbElm />
                </div>
                <ButtonElm
                    className='md:!hidden'
                    type="text"
                    icon={<TbMessageFilled size={20} />}
                // onClick={() => dispatch(menuCollapse(!collapsed))}
                // style={{
                // width: 64,
                // height: 64,
                // }}
                />

                <div className='flex justify-center items-center gap-3'>
                    <ButtonElm
                        className='hover:!bg-transparent !p-1'
                        type={"text"}
                        onClick={handleOpenSettingsDrawer}
                        aria-label='Settings'
                    ><IoSettingsOutline size={20} />
                    </ButtonElm>

                    <Notification />

                    <ProfileDropDown />

                </div>
            </Header>

            <Content className='h-fit min-main-h my-6' >
                <Suspense fallback={<SuspenseLoading className='suspense-height' />}>
                    <Outlet />
                </Suspense>
            </Content>

            <div className={'mt-auto'}>
                <MainFooter />
            </div>
        </>
    )
}

export default HeaderComp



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
        if (latestNotify && !latestNotify.id && !latestNotify.time) {
            for (let i = 0; i < notifications.length; i++) {
                if (!notifications[i].isRead) { count++ }
            }
        } else {
            for (let i = 0; i < notifications.length; i++) {
                if (notifications[i].id === latestNotify?.id) { break; }
                if (!notifications[i].isRead) { count++; }
            }
        }
        return count;
    }, [latestNotify, notifications]);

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
                className='hover:!bg-transparent !p-1'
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

    const { token: { colorBorder } } = theme.useToken();
    const messageAnt = useMessageAnt();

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
        messageAnt.info(`Meow! ${notification.title}`)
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
            title={"Notifications"}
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
                loadMore={<>
                    <div ref={loadMoreRef}>
                        {isFetchingNextPage &&
                            <div style={{ borderColor: colorBorder, padding: '0.5rem 1rem' }}>
                                <Skeleton avatar
                                    title={{ style: { width: "80%", marginTop: 0 } }}
                                    paragraph={{ style: { width: "20%", marginTop: "0.5rem" }, rows: 1 }}
                                    active
                                />
                            </div>
                        }
                    </div>
                </>}
                loading={isPending}
                renderItem={(item) => (
                    <List.Item
                        onClick={() => handleNotificationClick(item)}
                        style={{ padding: '0.5rem 1rem' }}
                        className={`${item.isRead ? "" : "bg-colorPrimary/10"} w-full !flex cursor-pointer py hover:bg-colorPrimary/20 duration-200`}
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
        </Drawer>
    );
};


const ProfileDropDown = () => {

    const {
        token: {
            colorBgContainer,
            boxShadowSecondary,
            colorBorder,
            borderRadius
        }
    } = theme.useToken();

    const { mutate: logoutMutate } = useLogOut();

    const handleLogout = () => {
        logoutMutate()
    }

    const userData = {
        profileImage: "https://i.pravatar.cc/300?img=41",
        firstName: "John",
        lastName: "Doe",
        emailId: "example@gmail.com",
    }

    return (
        <Dropdown
            trigger={['hover']}
            dropdownRender={() => (
                <div
                    style={{
                        boxShadow: boxShadowSecondary,
                        backgroundColor: colorBgContainer,
                        borderColor: colorBorder,
                        borderRadius: borderRadius
                    }}
                    className='p-4 min-w-[300px] border overflow-hidden flex flex-col items-start justify-start'
                >

                    <div className='w-full flex justify-start items-center gap-3'>

                        {userData?.profileImage ? (
                            <Avatar size={40} src={userData?.profileImage} className='object-cover' alt={"Profile"} />
                        ) : (
                            <Avatar size={40} icon={<UserOutlined />} alt={"Profile"} />
                        )}

                        <div className='text-left text-base'>
                            <p>{[userData?.firstName, userData?.lastName].filter(Boolean).join(' ')}</p>
                            <div>{userData?.emailId}</div>
                        </div>

                    </div>

                    <Divider className='!my-3' />

                    <ButtonElm
                        icon={<UserOutlined />}
                        className='w-full !justify-start'
                        type={"text"}
                        size='large'
                        aria-label='View Profile'
                    >View Profile
                    </ButtonElm>

                    <ButtonElm
                        onClick={handleLogout}
                        icon={<LogoutOutlined />}
                        className='w-full !justify-start'
                        type={"text"}
                        size='large'
                        aria-label='Log out'
                    >Log out
                    </ButtonElm>
                    {/* <ButtonElm
                        icon={<UserOutlined />}
                        className='w-full !justify-start'
                        type={"text"}
                        size='large'
                        aria-label='View Profile'
                    >View Profile
                    </ButtonElm>
                    <ButtonElm
                        icon={<LogoutOutlined />}
                        className='w-full !justify-start'
                        type={"text"}
                        size='large'
                        aria-label='Log out'
                    >Log out
                    </ButtonElm> */}
                </div>
            )}
        >
            <ButtonElm
                className='hover:!bg-transparent ml-4 !rounded-full'
                type={"text"}
                icon={<Avatar size={40} src={'https://i.pravatar.cc/300?img=41'} alt={"Profile"} />}
                aria-label='Profile'
            />
        </Dropdown>
    )
};