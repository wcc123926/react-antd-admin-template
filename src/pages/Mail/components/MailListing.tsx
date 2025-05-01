import React, { useState } from 'react';
import { Avatar, ConfigProvider, Input, Pagination, Popover, TableColumnsType, TableProps, theme, Typography } from 'antd';
import { formatDateEmail } from '../../../utils/helpers';
import { FaStar, FaRegStar } from "react-icons/fa";
import { useAppDispatch } from '../../../redux/store';
import { FileOutlined, PictureOutlined } from '@ant-design/icons';
import { useSearchParams } from 'react-router-dom';
import { FaArrowLeft } from "react-icons/fa6";
import { MdOutlineArrowBackIos, MdOutlineArrowForwardIos } from "react-icons/md";
import { TiArrowSortedDown } from "react-icons/ti";
import { LuForward, LuReply } from "react-icons/lu";
import dayjs from 'dayjs';
import { ButtonElm } from '../../../components/Button/ButtonElm';
import { MailType, storeActiveMail } from '../../../redux/slices/mailSlice';
import CustomTable from '../../../components/Table/CustomTable';
import { TbReload } from 'react-icons/tb';

const { Search } = Input;
const { Text, Title } = Typography;

const MailListing: React.FC = () => {

    const {
        token: { boxShadowSecondary, colorBorder, borderRadius }
    } = theme.useToken();

    const dispatch = useAppDispatch();
    const [searchParams, setSearchParams] = useSearchParams();
    const mailId = searchParams.get("mailId");

    const emailData: MailType[] = [
        {
            id: 1,
            key: 1,
            sender: "John Doe",
            email: "john.doe@example.com",
            subject: "Meeting Reminder",
            message: "Don't forget about the meeting scheduled at 3 PM tomorrow. Let's discuss the holiday plans this weekend. Let's discuss the holiday plans this weekend.",
            time: "2024-12-05 10:00:00",
            tag: "Work",
            isRead: true,
            starred: true,
        },
        {
            id: 2,
            key: 2,
            sender: "Jane Smith",
            email: "jane.smith@example.com",
            subject: "Holiday Plans",
            message: "Let's discuss the holiday plans this weekend. Let's discuss the holiday plans this weekend. Let's discuss the holiday plans this weekend.",
            time: "2024-12-05 09:30:00",
            tag: "Personal",
            isRead: true,
            starred: false,
        },
        {
            id: 3,
            key: 3,
            sender: "Amazon",
            email: "no-reply@amazon.com",
            subject: "Order Confirmation",
            message: "Your order has been shipped and will arrive soon. Let's discuss the holiday plans this weekend. Let's discuss the holiday plans this weekend.",
            time: "2024-12-04 15:45:00",
            tag: "Shopping",
            isRead: false,
            starred: false,
            attachments: [
                { attachmentId: "jikan", type: 'image/jpeg', url: 'https://lookaside.fbsbx.com/ig_messaging_cdn/?asset_id=572753712024056&signature=AbxaYY-UfoyzRhXGCw6Jf_keiyGsqfYOwrwxJwhr1IBl0WofHFmdKzeJuLkyYl2HwbGrF1Y8DV12fD2B4Lh-gPvGu5YwWTsD1GD4qIiFSrJP5q4O8eqMcEqBp2AKcImoQWsN7XxgsxXJEJQ-wkkztD1El0ga2e-8yS4TTWsGKGM4_yGwqujGIvXgCK5b2kwhDg-2fftE4E4hSiCb7bLygqMQfcyS2A' },
                { attachmentId: "yasashiku", type: 'application/pdf', url: '/path/to/file1.pdf' },
            ],
        },
        {
            id: 4,
            key: 4,
            sender: "GitHub",
            email: "support@github.com",
            subject: "Security Alert",
            message: "A new login to your account was detected. Let's discuss the holiday plans this weekend. Let's discuss the holiday plans this weekend.",
            time: "2024-12-04 20:00:00",
            tag: "Security",
            isRead: true,
            starred: true,
        },
        {
            id: 5,
            key: 5,
            sender: "Alice Brown",
            email: "alice.brown@example.com",
            subject: "Project Update",
            message: "The new designs for the project are ready for review. Let's discuss the holiday plans this weekend. Let's discuss the holiday plans this weekend.",
            time: "2024-12-03 18:30:00",
            tag: "Work",
            isRead: false,
            starred: false,
        },
        {
            id: 6,
            key: 6,
            sender: "LinkedIn",
            email: "notifications@linkedin.com",
            subject: "New Connection Request",
            message: "You have a new connection request from Mike. Let's discuss the holiday plans this weekend. Let's discuss the holiday plans this weekend.",
            time: "2024-12-03 08:15:00",
            tag: "Social",
            isRead: false,
            starred: false,
        },
        {
            id: 7,
            key: 7,
            sender: "Emily Clark",
            email: "emily.clark@example.com",
            subject: "Birthday Party",
            message: "You're invited to my birthday party on Saturday. Let's discuss the holiday plans this weekend. Let's discuss the holiday plans this weekend.",
            time: "2024-12-02 16:00:00",
            tag: "Personal",
            isRead: true,
            starred: true,
        },
        {
            id: 8,
            key: 8,
            sender: "PayPal",
            email: "service@paypal.com",
            subject: "Payment Received",
            message: "You have received a payment of $500. Let's discuss the holiday plans this weekend. Let's discuss the holiday plans this weekend.",
            time: "2024-12-02 11:45:00",
            tag: "Finance",
            isRead: true,
            starred: false,
        },
        {
            id: 9,
            key: 9,
            sender: "Sarah Johnson",
            email: "sarah.johnson@example.com",
            subject: "Reunion Details",
            message: "Looking forward to our reunion next month. Let's discuss the holiday plans this weekend. Let's discuss the holiday plans this weekend.",
            time: "2024-12-01 19:20:00",
            tag: "Personal",
            isRead: false,
            starred: false,
        },
        {
            id: 10,
            key: 10,
            sender: "Slack",
            email: "no-reply@slack.com",
            subject: "Workspace Invitation",
            message: "You have been invited to join the Tech Team workspace. Let's discuss the holiday plans this weekend. Let's discuss the holiday plans this weekend.",
            time: "2024-12-01 10:10:00",
            tag: "Work",
            isRead: false,
            starred: false,
        },
        {
            id: 11,
            key: 11,
            sender: "Twitter",
            email: "notifications@twitter.com",
            subject: "New Followers",
            message: "You have 3 new followers on your profile. Let's discuss the holiday plans this weekend. Let's discuss the holiday plans this weekend.",
            time: "2024-11-30 14:50:00",
            tag: "Social",
            isRead: true,
            starred: true,
        },
        {
            id: 12,
            key: 12,
            sender: "Netflix",
            email: "info@netflix.com",
            subject: "Subscription Renewal",
            message: "Your subscription will be renewed on December 7. Let's discuss the holiday plans this weekend. Let's discuss the holiday plans this weekend.",
            time: "2024-11-30 08:00:00",
            tag: "Entertainment",
            isRead: false,
            starred: false,
        },
        {
            id: 13,
            key: 13,
            sender: "Jessica Taylor",
            email: "jessica.taylor@example.com",
            subject: "I quit",
            message: "Bye",
            time: "2024-11-29 17:30:00",
            tag: "Work",
            isRead: true,
            starred: true,
        },
        {
            id: 14,
            key: 14,
            sender: "Spotify",
            email: "support@spotify.com",
            subject: "Your Weekly Mix",
            message: "Check out your personalized weekly mix! Let's discuss the holiday plans this weekend. Let's discuss the holiday plans this weekend.",
            time: "2024-11-28 09:15:00",
            tag: "Entertainment",
            isRead: false,
            starred: false,
        },
        {
            id: 15,
            key: 15,
            sender: "Bank of America",
            email: "alerts@bankofamerica.com",
            subject: "Account Alert",
            message: "Your account balance is below $100. Let's discuss the holiday plans this weekend. Let's discuss the holiday plans this weekend.",
            time: "2024-11-27 20:10:00",
            tag: "Finance",
            isRead: true,
            starred: true,
        },
        {
            id: 16,
            key: 16,
            sender: "Anna Williams",
            email: "anna.williams@example.com",
            subject: "Photo Album",
            message: "I've shared a photo album with you. Check it out! Let's discuss the holiday plans this weekend. Let's discuss the holiday plans this weekend.",
            time: "2024-11-26 14:25:00",
            tag: "Personal",
            isRead: false,
            starred: false,
        },
        {
            id: 17,
            key: 17,
            sender: "Dropbox",
            email: "no-reply@dropbox.com",
            subject: "File Shared",
            message: "A file has been shared with you. Let's discuss the holiday plans this weekend. Let's discuss the holiday plans this weekend.",
            time: "2024-11-25 18:40:00",
            tag: "Work",
            isRead: false,
            starred: false,
        },
        {
            id: 18,
            key: 18,
            sender: "Chris Evans",
            email: "chris.evans@example.com",
            subject: "Dinner Invitation",
            message: "Join us for dinner on Friday night. Let's discuss the holiday plans this weekend. Let's discuss the holiday plans this weekend.",
            time: "2024-11-24 13:00:00",
            tag: "Personal",
            isRead: true,
            starred: true,
        },
        {
            id: 19,
            key: 19,
            sender: "Apple",
            email: "support@apple.com",
            subject: "New Updates Available",
            message: "Your devices have new updates ready for installation. Let's discuss the holiday plans this weekend. Let's discuss the holiday plans this weekend.",
            time: "2024-11-23 11:45:00",
            tag: "Tech",
            isRead: true,
            starred: false,
        },
        {
            id: 20,
            key: 20,
            sender: "Zoom",
            email: "no-reply@zoom.us",
            subject: "Meeting Scheduled",
            message: "Your meeting has been scheduled for next Monday. Let's discuss the holiday plans this weekend. Let's discuss the holiday plans this weekend.",
            time: "2024-11-22 16:30:00",
            tag: "Work",
            isRead: true,
            starred: true,
        },
        {
            id: 21,
            key: 21,
            sender: "Facebook",
            email: "alerts@facebook.com",
            subject: "Friend Request",
            message: "You have a new friend request. Let's discuss the holiday plans this weekend. Let's discuss the holiday plans this weekend.",
            time: "2024-11-21 12:50:00",
            tag: "Social",
            isRead: true,
            starred: false,
        },
        {
            id: 22,
            key: 22,
            sender: "Mark Lee",
            email: "mark.lee@example.com",
            subject: "Presentation Feedback",
            message: "The presentation was great, but here are some suggestions. Let's discuss the holiday plans this weekend. Let's discuss the holiday plans this weekend.",
            time: "2024-11-20 15:15:00",
            tag: "Work",
            isRead: false,
            starred: false,
        },
        {
            id: 23,
            key: 23,
            sender: "Udemy",
            email: "support@udemy.com",
            subject: "Course Completion Certificate",
            message: "Congratulations on completing your course! Let's discuss the holiday plans this weekend. Let's discuss the holiday plans this weekend.",
            time: "2024-11-19 10:05:00",
            tag: "Education",
            isRead: true,
            starred: true,
        },
    ];

    // const emailDatam: MailType[] = []
    const totalData = emailData?.length;
    const isPending = false;

    const [, setSearchVal] = useState("")

    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(50)


    const handleMailDetail = (record: MailType) => {
        dispatch(storeActiveMail(record));
        const currentParams = new URLSearchParams(searchParams);
        currentParams.set("mailId", record.id?.toString());
        // navigate(`?${currentParams.toString()}`);
        setSearchParams(currentParams)
    }

    const starTheMail = (isStarred: boolean, e: React.MouseEvent<HTMLElement, MouseEvent>) => {
        e.stopPropagation();
        console.log(isStarred);
    }

    const columns: TableColumnsType<MailType> = [
        {
            title: 'Sender',
            width: 230,
            dataIndex: 'sender',
            key: 'sender',
            ellipsis: true,
            align: 'start',
            render: (text, data) => (
                <div>
                    <div className='flex-grow flex justify-start items-center gap-2'>
                        {data.starred ?
                            <ButtonElm
                                type='text'
                                className='!rounded-full !aspect-square !p-1.5'
                                onClick={(e) => starTheMail(false, e)}
                            >
                                <FaStar size={17} fill='gold' className='cursor-pointer' />
                            </ButtonElm>
                            :
                            <ButtonElm
                                type='text'
                                className='!rounded-full !aspect-square !p-1.5'
                                onClick={(e) => starTheMail(true, e)}
                            >
                                <FaRegStar size={17} className='text-gray-400 cursor-pointer' />
                            </ButtonElm>
                        }
                        {data.isRead ? <Text type='secondary' strong>{text}</Text> :
                            <Text strong>{text}</Text>}
                    </div>
                </div>
            )
        },
        {
            title: 'Subject',
            dataIndex: 'subject',
            key: 'subject',
            ellipsis: true,
            align: 'start',
            render: (text: string, data) => (
                <div className='w-full'>
                    {data.isRead ?
                        <Text ellipsis type='secondary'>
                            <Text>{text}</Text> - <Text type="secondary">{data.message}</Text>
                        </Text>
                        :
                        <Text ellipsis strong type='secondary'>
                            <Text>{text}</Text> - <Text type="secondary">{data.message}</Text>
                        </Text>
                    }
                    {data.attachments && data.attachments?.length > 0 && (
                        <div className="attachments mt-2 flex justify-start items-center gap-3" >
                            {data.attachments.map((attachment, index) => (
                                <a
                                    style={{ borderColor: colorBorder }}
                                    key={index}
                                    href={attachment.url ?? undefined}
                                    onClick={(e) => e.stopPropagation()}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="border px-3 py-1 max-w-40 rounded-full flex items-center gap-2 overflow-hidden text-ellipsis whitespace-nowrap"
                                >
                                    {attachment.type?.startsWith('image') ? (
                                        <PictureOutlined className="text-lg text-blue-500" />
                                    ) : (
                                        <FileOutlined className="text-lg text-green-500" />
                                    )}
                                    <span className="text-sm overflow-hidden text-ellipsis whitespace-nowrap block" >
                                        {attachment.url?.split('/').pop()}
                                    </span>
                                </a>
                            ))}
                        </div>
                    )}
                </div>
            ),
        },
        {
            title: 'Date',
            width: 120,
            dataIndex: 'time',
            key: 'time',
            ellipsis: true,
            align: 'end',
            render: (time: string, data) => <>
                {data.isRead ?
                    <Text type="secondary">{formatDateEmail(time)}</Text>
                    :
                    <Text >{formatDateEmail(time)}</Text>
                }
            </>
        },
    ];

    const rowSelection: TableProps<MailType>['rowSelection'] = {
        onChange: (selectedRowKeys: React.Key[], selectedRows: MailType[]) => {
            console.log(`selectedRowKeys: ${selectedRowKeys}`, 'selectedRows: ', selectedRows);
        },
    };

    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchVal(e.target.value);
    };

    const height = document.documentElement.clientHeight - 85 - 39;

    const handleReload = () => {
        // recall the table api
        // reload();
        // throttle the reload to about 2000ms
    };

    return (
        <div>
            <div className="flex justify-between items-center my-4">
                <div className="flex-grow flex justify-start items-center gap-2 mr-4">
                    <ButtonElm
                        className='h-full !bg-transparent'
                        type={"text"}
                        onClick={handleReload}
                        aria-label='Refresh'
                        title='Refresh'
                    ><TbReload className='opacity-60' size={20} />
                    </ButtonElm>

                    <Search
                        placeholder="Search by name, or detail"
                        onChange={handleSearch}
                        onSearch={(val) => setSearchVal(val)}
                        size="large"
                        className='max-w-2xl'
                        allowClear
                    />
                </div>
                {!mailId &&
                    <div className="flex-shrink-0 mr-4">
                        <Pagination
                            simple
                            showSizeChanger
                            defaultCurrent={1}
                            current={currentPage}
                            pageSize={pageSize}
                            total={totalData}
                            onChange={(page, size) => {
                                setCurrentPage(page);
                                setPageSize(size);
                            }}
                            size="small"
                        />
                    </div>
                }
            </div>

            {!mailId ? (
                <div className='bg-colorBgContainer table-height overflow-hidden h-full'
                    style={{ borderRadius: borderRadius }}
                >
                    <CustomTable
                        columns={columns}
                        loading={isPending}
                        dataSource={emailData}
                        scroll={{ x: '100%', y: height }}
                        rowSelection={{ ...rowSelection }}
                        pageExist={false}
                        style={{ boxShadow: boxShadowSecondary }}
                        className='h-full'
                        rowClassName={(record) =>
                            `${record.isRead ? "" : "bg-colorPrimary/10"} cursor-pointer`
                        }
                        onRow={(record) => ({
                            onClick: () => handleMailDetail(record)
                        })}
                    />
                </div>
            ) : (
                <MailDetail key={mailId} height={height} />
            )}
        </div>
    );
};

export default MailListing;



/**MailDetail************************************************************************************************************************** */

interface MailDetailProps {
    height: number;
}

const MailDetail: React.FC<MailDetailProps> = ({
    height
}) => {

    // const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();

    const {
        token: { colorBgContainer }
    } = theme.useToken();

    const navigateToListingMail = () => {
        const newParams = new URLSearchParams(searchParams);
        newParams.delete('mailId');
        setSearchParams(newParams);
    };

    const emailData = {
        from: { name: "Bug Slayer", email: "bug.slayer@example.com" },
        to: "code.wizard@example.com",
        date: "2025-04-20T04:20:00Z",
        subject: "Your Code Just Leveled Up!",
        mailedBy: "dev.mail.com",
        signedBy: "auth.dev.com",
        content: `
            <div style="font-family: 'Roboto', Arial, sans-serif; margin: 0 auto; background-color: #FFF; ">
                <img src="https://ci3.googleusercontent.com/meips/ADKq_NbpWxaBrWO-sfIVMTrRAX0CJ94SIjW6G0kWM2N6Qi-KefS2d5WrS6aQLIupufQRHP9hdMNci-gcAVXv9yXx0ZwHlocz51spvxiu0B1QaOBVFTRxBB2D_mL2pYeCTlMn0h8=s0-d-e1-ft#https://cdn.smartlink.intlgame.com/mjml-email/pubg/20250328/img/pic1_en.jpg" alt="Anime character defeating a bug"  />
                <h1 style="text-align: center; color: #2c3e50; font-size: 32px; margin-bottom: 10px;">Your Code Just Leveled Up!</h1>
                <p style="text-align: center; color: #7f8c8d; font-size: 16px; margin-bottom: 30px;">Ever feel like your bugs are straight-up anime villains? We got you. Scroll down for some dev wisdom with a twist.</p>
    
                <!-- Main Content: Developer Struggles with Anime Vibes -->
                <div style="background-color: #fff; padding: 20px; border-radius: 10px; margin-bottom: 25px;">
                    <h2 style="color: #e74c3c; font-size: 24px; margin-bottom: 15px;">When Your Code Fights Back</h2>
                    <p style="color: #34495e; font-size: 16px; line-height: 1.6;">You’re deep in the zone, crushing that feature, when suddenly—a wild bug appears. It’s like facing a final boss with no save points. But chill, we’ve got the ultimate power-up for you.</p>
                    <div style="text-align: center; margin: 20px 0;">
                        <p style="font-style: italic; color: #7f8c8d; margin-top: 10px;">“Defeating bugs like it’s the final arc.”</p>
                    </div>
                </div>
    
                <!-- Motivational Section -->
                <div style="background-color: #ecf0f1; padding: 20px; border-radius: 10px; margin-bottom: 25px;">
                    <h2 style="color: #27ae60; font-size: 24px; margin-bottom: 15px;">Dev Wisdom of the Day</h2>
                    <p style="color: #2c3e50; font-size: 16px; line-height: 1.6;">“It’s not a bug, it’s a feature... said every dev ever, right before rage-quitting to watch anime.”</p>
                    <div style="text-align: center; margin: 20px 0;">
                        <img src="https://i.ibb.co/5vX3dYj/anime-dev-motivation.jpg" alt="Anime character with a motivational quote" style="max-width: 100%; border-radius: 8px; box-shadow: 0 4px 8px rgba(0,0,0,0.1);" />
                        <p style="font-style: italic; color: #7f8c8d; margin-top: 10px;">“When the stack overflows, so does my patience.”</p>
                    </div>
                </div>
    
                <!-- Fake Error Message -->
                <div style="background-color: #2c3e50; color: #ecf0f1; padding: 20px; border-radius: 10px; margin-bottom: 25px; text-align: center;">
                    <h2 style="color: #e74c3c; font-size: 22px; margin-bottom: 10px;">Error 418: I’m a Teapot</h2>
                    <p style="font-size: 16px; line-height: 1.6;">Your code has triggered an ancient curse. Please perform a ritual (or just <code style="background-color: #34495e; padding: 2px 6px; border-radius: 4px;">git reset --hard</code>) to appease the spirits.</p>
                    <img src="https://i.ibb.co/2d3mY4W/anime-error-message.jpg" alt="Anime-style error message" style="max-width: 100%; border-radius: 8px; margin-top: 15px;" />
                </div>
    
                <!-- Footer -->
                <footer style="text-align: center; color: #7f8c8d; font-size: 14px; margin-top: 40px; border-top: 1px solid #bdc3c7; padding-top: 20px;">
                    <p>Need more dev humor? Check out <a href="https://dev.to/" target="_blank" style="color: #2980b9; text-decoration: none;">DEV Community</a> or just stare at your IDE until inspiration strikes.</p>
                </footer>
            </div>
        `
    };


    const emailDetails = [
        { header: "Reply-to:", content: "MemeGuard <reply@memes.com>" },
        { header: "To:", content: "fellowmemer@gmail.com" },
        { header: "Date:", content: "Apr 20, 2025, 4:20 AM" },
        { header: "Subject:", content: "Is Your PC Ready for the Meme-pocalypse?... Extended Warranty for Your Graphics Card Inside" },
        { header: "Mailed-by:", content: "bounce.memes.com" },
        { header: "Signed-by:", content: "memes.com" },
        { header: "Security:", content: "Standard encryption (TLS)" },
    ];

    const popoverContent = (
        <div className="p-2 rounded-lg">
            <table className="w-full">
                <tbody>
                    {emailDetails.map((detail, index) => (
                        <tr key={index}>
                            <td className="text-right pr-3">
                                <Text type='secondary'>{detail.header}</Text>
                            </td>
                            <td className="text-left">{detail.content}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );


    return (
        <div style={{ backgroundColor: colorBgContainer }}
            className='table-height rounded-lg flex flex-col justify-start items-start'
        >
            <div className='flex items-center justify-between w-full'>
                <div className='flex justify-center items-center'>
                    <ButtonElm
                        type='text'
                        title='Back'
                        size='large'
                        className='py-5 !rounded-none'
                        onClick={navigateToListingMail}
                    >
                        <FaArrowLeft />
                    </ButtonElm>
                </div>

                <div className='flex justify-center items-center gap-3'>
                    <Text type='secondary'>2 of 1,286</Text>

                    <div>
                        <ButtonElm
                            type='text'
                            title='Newer'
                            size='large'
                            className='py-5 !rounded-none'
                        >
                            <MdOutlineArrowBackIos />
                        </ButtonElm>
                        <ButtonElm
                            type='text'
                            title='Older'
                            size='large'
                            className='py-5 !rounded-none'
                        >
                            <MdOutlineArrowForwardIos />
                        </ButtonElm>
                    </div>
                </div>
            </div>

            <ConfigProvider
                theme={{
                    algorithm: theme.defaultAlgorithm,
                    token: {
                        colorTextDescription: '#5E5E5E',
                    }
                }}
            >
                <div
                    className="bg-white overflow-auto flex-grow p-4 w-full rounded-b-lg"
                    style={{ height }}
                >
                    {/* Subject and Sender */}
                    <Title level={3} className="pl-16 m-0">
                        {emailData.subject}
                    </Title>

                    <div className="flex items-center justify-between mb-4">

                        <div className='flex justify-start items-center gap-3.5'>
                            <Avatar src={'https://i.pravatar.cc/300?img=40'} size={50}>H</Avatar>
                            <div >
                                <Text className='!font-semibold'>{emailData.from.name}</Text>
                                <Text type='secondary' className='text-xs'> &lt;{emailData.from.email}&gt;</Text>
                                <br />

                                <div className='flex justify-start items-start flex-grow'>
                                    <Text className='text-xs' type='secondary'>to {emailData.to}</Text>

                                    <Popover
                                        content={popoverContent}
                                        title={null}
                                        trigger="click"
                                        destroyTooltipOnHide
                                        placement='bottomLeft'
                                    >
                                        <ButtonElm
                                            title='Show details'
                                            aria-label='Show details'
                                            type='text'
                                            className='ml-1 !p-0 !w-fit !h-fit'
                                        >
                                            <TiArrowSortedDown size={15} />
                                        </ButtonElm>
                                    </Popover>
                                </div>
                            </div>
                        </div>
                        <Text type="secondary" className='text-xs'>
                            {dayjs(emailData.date).format("MMM D, YYYY, h:mm A")}
                        </Text>
                    </div>


                    {/* Email Content */}
                    <div className="pl-16">
                        <div className='bg-white mt-10 overflow-auto'
                            style={{ scrollbarWidth: "thin" }}
                        >
                            {/* check out react letter and sanitize */}
                            {/* <pre className="text-gray-800 whitespace-pre-wrap">{emailData.content}</pre> */}
                            {emailData.content && <div className='text-gray-800' dangerouslySetInnerHTML={{ __html: emailData.content }} />}
                        </div>

                        <div className='mt-10 flex justify-start items-center gap-3'>
                            <ButtonElm
                                type='default'
                                icon={<LuReply className='text-lg' />}
                                className='!bg-white'
                            >
                                Reply
                            </ButtonElm>
                            <ButtonElm
                                type='default'
                                icon={<LuForward className='text-lg' />}
                                className='!bg-white'
                            >
                                Forward
                            </ButtonElm>
                        </div>
                    </div>
                </div>
            </ConfigProvider>
        </div>
    )
}