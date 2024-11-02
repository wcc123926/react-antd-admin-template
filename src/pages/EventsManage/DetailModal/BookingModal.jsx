import React, { useState } from 'react';
import { Image, Layout, Space, theme, Tooltip, Typography } from 'antd';
import { CustomTable } from '../../../components';
import { noData } from '../../../utils/helpers';
import { EyeOutlined } from '@ant-design/icons';
import { FcInfo } from 'react-icons/fc';
import TableModal from '../TableModal';

const { Text } = Typography;

const BookingModal = ({
    dataSource
}) => {

    const [selected, setSelected] = useState(null)

    const [openView, setOpenView] = useState({
        open: false,
        title: null
    })

    const openDetailModal = ({ title, data }) => {
        setSelected(data);
        setOpenView(prev => ({
            ...prev,
            title,
            open: true
        }));
    }

    const {
        token: {
            colorBgContainer,
            borderRadiusLG,
        }
    } = theme.useToken();

    const columns = [
        {
            title: 'Booking Details',
            align: 'center',
            children: [
                {
                    title: 'ID',
                    width: 100,
                    align: "center",
                    dataIndex: 'id',
                    sorter: (a, b) => a.id - b.id,
                    render: (id) => (
                        <div className='cell-center'>
                            <Text type='secondary'>#<Text>{id}</Text></Text>
                        </div>
                    )
                },
                {
                    title: 'Booking Details',
                    width: 200,
                    align: 'center',
                    key: 'booking_details',
                    render: (record) => (
                        <div className='cell-center'>
                            <div className='flex flex-col gap-0.5 items-center justify-center'>
                                <Space direction='horizontal'>
                                    <Text >Booked:</Text>
                                    <Text >{record?.total_ticket}  <Text type='secondary'>tickets</Text></Text>
                                </Space>
                                <Space direction='horizontal'>
                                    <Text >Attended:</Text>
                                    <Text >{record?.attended}  <Text type='secondary'>Users</Text></Text>
                                </Space>
                            </div>
                        </div>
                    ),
                },
                {
                    title: 'Payment Information',
                    align: 'center',
                    width: 200,
                    key: 'payment_info',
                    render: (record) => (
                        <div className='cell-center'>
                            <div className='flex flex-col gap-0.5 items-center justify-center'>
                                <Space direction='horizontal'>
                                    <Text >Total Cost:</Text>
                                    <Text strong>${record?.price?.toFixed(2)}</Text>
                                </Space>
                                <Space direction='horizontal'>
                                    <Text >Discount:</Text>
                                    <Text strong>${record?.discount_amount?.toFixed(2)} </Text>
                                </Space>
                                <Space direction='horizontal'>
                                    <Text >Paid Amount:</Text>
                                    <Text strong>${record?.payed_amt?.toFixed(2)}</Text>
                                </Space>
                            </div>
                        </div>
                    ),
                },
                {
                    title: 'Booking Date',
                    align: 'center',
                    width: 200,
                    key: 'booking_date',
                    render: (record) => (
                        <div className='cell-center'>
                            {record?.date}
                        </div>
                    ),
                }
            ]

        },
        {
            title: 'User Details',
            align: 'center',
            children: [
                {
                    title: 'User ID',
                    width: 100,
                    align: "center",
                    dataIndex: 'booked_by',
                    sorter: (a, b) => a.id - b.id,
                    render: (data) => (<div className='cell-center'>
                        <Text type='secondary'>#<Text>{data?.user_info?.user_id}</Text></Text>
                    </div>)
                },
                {
                    title: 'User',
                    width: 300,
                    align: "center",
                    dataIndex: 'booked_by',
                    render: (data) => (
                        <div className='mx-auto w-full flex justify-between items-center h-full gap-3'>
                            {data?.image_url ? (
                                <div className='ml-2 w-14 flex-shrink-0'>
                                    <Image
                                        visible={false}
                                        src={data?.image_url}
                                        alt='Event'
                                        className='w-full aspect-square rounded object-cover object-top'
                                        preview={{ mask: <EyeOutlined /> }}
                                    />
                                </div>
                            ) : null}
                            <div className='flex-grow text-start flex flex-col gap-0.5 items-start justify-center'>
                                <Text strong>{data?.name}</Text>
                                <Text type="secondary">{data?.email}</Text>
                            </div>
                        </div>
                    )
                },
                {
                    title: 'Address',
                    align: 'center',
                    dataIndex: 'booked_by',
                    key: 'booked_by',
                    width: 300,
                    render: (data) => (
                        <div className='cell-center mx-auto w-fit'>
                            <div className='flex flex-col gap-0.5 items-center justify-center'>
                                <Text strong>{data?.user_info?.address}</Text>
                                <Text type="secondary">{data?.user_info?.phone}</Text>
                            </div>
                        </div>
                    ),
                },
            ]
        },
        {
            title: 'Tickets',
            width: 100,
            align: "center",
            dataIndex: 'ticket_info',
            render: (data) => (
                <div className='cell-center'>
                    {data?.length ? (
                        <Tooltip title={"View"}>
                            <FcInfo
                                size={20}
                                onClick={() => openDetailModal({
                                    title: "Tickets",
                                    data: data?.map((val => val.ticket_info))
                                })}
                                className='cursor-pointer duration-300'
                            />
                        </Tooltip>
                    ) : (noData())}
                </div>
            ),
        },
    ];


    return (
        <>
            <Layout
                style={{
                    background: colorBgContainer,
                    borderRadius: borderRadiusLG
                }}
            >
                <div>
                    <CustomTable
                        columns={columns}
                        dataSource={dataSource}
                        scroll={{ x: 8 * 150, y: 69 * 10 }}
                        pagination={false}
                        expandable={false}
                        style={{ width: 5 * 150 }}
                        bordered
                    />
                </div>
            </Layout>

            <TableModal
                title={openView.title}
                open={openView.open}
                setOpen={setOpenView}
                selected={selected}
                setSelected={setSelected}
            />
        </>
    );
};

export default BookingModal;
/**
 * 
 * Issue:
 *   - need users within ticket array
 *   - got tickets within users array.
 * 
 *  But if following response approach, 
 *   - we get clone users.
 *   - why not merge same users's data and we stack all tickets bought by them in user's object property
 * 
 * 
 * 
 * 
{
    "id": 411,
    "total_ticket": 1,          \\     total bought
    "attended": 1,               \\    total attended
    "price": 0,                   \\   total price after summing price of all tickets ?
    "discount_amount": 0,          \\  total price discounted ?
    "payed_amt": 0,                 \\ total earnings?
    "date": "2024-08-08 04:02:08",   \\
    "coupon_code": null,
    "event_id": 198,
    "user_id": 401,
    "guest_id": null,
    "created_at": "2024-08-08T04:02:08.000000Z",
    "updated_at": "2024-08-08T04:02:08.000000Z",
    "status": null,
    "transactionRefNo": null,
    "classi": null,
    "ticket_info": [
        {
            "id": 968,
            "total_ticket": 1,
            "gst_amt": null,
            "payable_amt": 0,
            "booked_id": 411,
            "ticket_id": 323,
            "event_id": null,
            "created_at": "2024-08-08T04:02:06.000000Z",
            "updated_at": "2024-08-08T04:02:08.000000Z",
            "ticket_info": {
                "id": 323,
                "total": 40,
                "type": "free",
                "web_show": "yes",
                "kind_id": null,
                "price": 0,
                "remaining": 33,
                "booked": 7,
                "event_id": 198,
                "created_at": "2024-08-08T03:52:17.000000Z",
                "updated_at": "2024-08-11T07:40:23.000000Z",
                "is_printing": null,
                "printing_ticket_number": null,
                "printing_ticket_price": null,
                "prefix": null,
                "bg_image": null,
                "paper_setup": null,
                "kind_info": null
            }
        }
    ],
    "booked_by": {
        "id": 401,
        "name": "Lalita Swar",
        "email": "jevixer270@biowey.com",
        "email_verified_at": null,
        "role": "user",
        "status": "active",
        "created_at": "2024-08-08T03:21:16.000000Z",
        "updated_at": "2024-08-08T03:34:00.000000Z",
        "access_token": null,
        "referral_code": "vLDgBz",
        "points": null,
        "otp": null,
        "otp_send": null,
        "otp_retry": null,
        "otp_blocked": null,
        "otp_verify": null,
        "registration_type": "email",
        "google_id": null,
        "image_url": "https:\/\/olaticket.com.au\/upload\/users\/1723088508.jpg",
        "user_info": {
            "id": 378,
            "address": "Maitland, Australia",
            "phone": "425327800",
            "gender": "Female",
            "image": "1723088508.jpg",
            "detail": null,
            "user_id": 401,
            "added_by": null,
            "referred_by": null,
            "created_at": "2024-08-08T03:21:16.000000Z",
            "updated_at": "2024-08-08T03:41:48.000000Z",
            "image_url": "https:\/\/olaticket.com.au\/upload\/users\/1723088508.jpg"
        }
    }
},
 */





/**
    {
                "id": 198,
                "title": "Maharaja",
                "detail": "<p>Tescyychv cg<\/p>",
                "gst": null,
                "start": "2024-08-11 10:00:00",
                "end": "2024-08-11 13:00:05",
                "status": "active",
                "is_featured": 0,
                "is_popular": 1,
                "organizer": "Sarswati",
                "email": "txtxtc@gmail.com",
                "phone": "425327800",
                "venue": "Auburn park",
                "image": "1723089248.jpg",
                "service_fee": 0,
                "subcat_id": null,
                "venue_id": 486,
                "cat_id": 6,
                "m_id": 107,
                "collected": null,
                "settled": null,
                "settled_date": null,
                "added_by": 107,
                "created_at": "2024-08-08T03:54:08.000000Z",
                "updated_at": "2024-08-11T07:11:38.000000Z",
                "subtitle": null,
                "image_url": "https:\/\/olaticket.com.au\/upload\/events\/1723089248.jpg",
                "ticket_info": [
                    {
                        "id": 323,
                        "total": 40,
                        "type": "free",
                        "web_show": "yes",
                        "kind_id": null,
                        "price": 0,
                        "remaining": 33,
                        "booked": 7,
                        "event_id": 198,
                        "created_at": "2024-08-08T03:52:17.000000Z",
                        "updated_at": "2024-08-11T07:40:23.000000Z",
                        "is_printing": null,
                        "printing_ticket_number": null,
                        "printing_ticket_price": null,
                        "prefix": null,
                        "bg_image": null,
                        "paper_setup": null,
                        "kind_info": null
                    },
                    {
                        "id": 332,
                        "total": 10,
                        "type": "free",
                        "web_show": "yes",
                        "kind_id": 10,
                        "price": 10,
                        "remaining": 10,
                        "booked": null,
                        "event_id": 198,
                        "created_at": "2024-09-02T04:36:28.000000Z",
                        "updated_at": "2024-09-02T04:36:28.000000Z",
                        "is_printing": null,
                        "printing_ticket_number": null,
                        "printing_ticket_price": null,
                        "prefix": null,
                        "bg_image": null,
                        "paper_setup": null,
                        "kind_info": {
                            "id": 10,
                            "title": "full package",
                            "status": "active",
                            "image": null,
                            "added_by": 1,
                            "created_at": "2022-08-18T18:56:48.000000Z",
                            "updated_at": "2022-08-18T18:56:48.000000Z"
                        }
                    },
                    {
                        "id": 335,
                        "total": 3,
                        "type": "paid",
                        "web_show": "yes",
                        "kind_id": 6,
                        "price": 999,
                        "remaining": 3,
                        "booked": null,
                        "event_id": 198,
                        "created_at": "2024-09-20T06:04:17.000000Z",
                        "updated_at": "2024-09-20T06:04:17.000000Z",
                        "is_printing": null,
                        "printing_ticket_number": null,
                        "printing_ticket_price": null,
                        "prefix": null,
                        "bg_image": null,
                        "paper_setup": null,
                        "kind_info": {
                            "id": 6,
                            "title": "worker",
                            "status": "active",
                            "image": null,
                            "added_by": 1,
                            "created_at": "2022-08-18T18:55:14.000000Z",
                            "updated_at": "2022-08-18T18:55:14.000000Z"
                        }
                    },
                    {
                        "id": 341,
                        "total": 10,
                        "type": "free",
                        "web_show": "yes",
                        "kind_id": 4,
                        "price": 10,
                        "remaining": 10,
                        "booked": null,
                        "event_id": 198,
                        "created_at": "2024-09-24T05:39:46.000000Z",
                        "updated_at": "2024-09-24T05:39:46.000000Z",
                        "is_printing": null,
                        "printing_ticket_number": null,
                        "printing_ticket_price": null,
                        "prefix": null,
                        "bg_image": null,
                        "paper_setup": null,
                        "kind_info": {
                            "id": 4,
                            "title": "Family",
                            "status": "active",
                            "image": null,
                            "added_by": 1,
                            "created_at": "2022-08-14T02:46:19.000000Z",
                            "updated_at": "2022-08-14T02:46:19.000000Z"
                        }
                    }
                ],
                "artist_info": [
                    {
                        "id": 245,
                        "name": "Sugam Pokharel",
                        "image": "a1676894633.jpg",
                        "detail": "<p>Sugam Pokharel is a Nepalese singer, music composer, songwriter, and radio jockey known for his contribution towards Nepali pop music. His first solo recording, Mero Sansaar (2001), became a top seller in Nepal.<\/p>",
                        "status": "inactive",
                        "parent": null,
                        "added_by": null,
                        "event_id": 198,
                        "old_id": 175,
                        "created_at": "2024-08-08T03:54:08.000000Z",
                        "updated_at": "2024-09-06T12:22:59.000000Z",
                        "image_url": "https:\/\/olaticket.com.au\/upload\/artist\/a1676894633.jpg"
                    }
                ],
                "venue_info": {
                    "id": 486,
                    "venue": "Auburn park",
                    "address": "Macquarie Road, Auburn NSW, Australia",
                    "capacity": "100",
                    "contact_name": "Rabina",
                    "contact_phone": "1234567890",
                    "contact_email": "Rabinasabinanco@gmail.com",
                    "contact_website": "https:\/\/www.sabinanco.com",
                    "status": "active",
                    "event_id": 198,
                    "added_by": null,
                    "created_at": "2024-08-11T07:11:38.000000Z",
                    "updated_at": "2024-08-11T07:11:38.000000Z"
                },
                "cat_info": {
                    "id": 6,
                    "title": "Movies",
                    "status": "active",
                    "image": null,
                    "added_by": 1,
                    "created_at": "2022-08-16T20:58:13.000000Z",
                    "updated_at": "2022-08-16T20:58:13.000000Z"
                },
                "eventcat_info": null,
                "booking_info": [
                    {
                        "id": 411,
                        "total_ticket": 1,
                        "price": 0,
                        "discount_amount": 0,
                        "payed_amt": 0,
                        "date": "2024-08-08 04:02:08",
                        "coupon_code": null,
                        "event_id": 198,
                        "user_id": 401,
                        "guest_id": null,
                        "created_at": "2024-08-08T04:02:08.000000Z",
                        "updated_at": "2024-08-08T04:02:08.000000Z",
                        "status": null,
                        "transactionRefNo": null,
                        "classi": null,
                        "attended": 1,
                        "ticket_info": [
                            {
                                "id": 968,
                                "total_ticket": 1,
                                "gst_amt": null,
                                "payable_amt": 0,
                                "booked_id": 411,
                                "ticket_id": 323,
                                "event_id": null,
                                "created_at": "2024-08-08T04:02:06.000000Z",
                                "updated_at": "2024-08-08T04:02:08.000000Z",
                                "ticket_info": {
                                    "id": 323,
                                    "total": 40,
                                    "type": "free",
                                    "web_show": "yes",
                                    "kind_id": null,
                                    "price": 0,
                                    "remaining": 33,
                                    "booked": 7,
                                    "event_id": 198,
                                    "created_at": "2024-08-08T03:52:17.000000Z",
                                    "updated_at": "2024-08-11T07:40:23.000000Z",
                                    "is_printing": null,
                                    "printing_ticket_number": null,
                                    "printing_ticket_price": null,
                                    "prefix": null,
                                    "bg_image": null,
                                    "paper_setup": null,
                                    "kind_info": null
                                }
                            }
                        ],
                        "booked_by": {
                            "id": 401,
                            "name": "Lalita Swar",
                            "email": "jevixer270@biowey.com",
                            "email_verified_at": null,
                            "role": "user",
                            "status": "active",
                            "created_at": "2024-08-08T03:21:16.000000Z",
                            "updated_at": "2024-08-08T03:34:00.000000Z",
                            "access_token": null,
                            "referral_code": "vLDgBz",
                            "points": null,
                            "otp": null,
                            "otp_send": null,
                            "otp_retry": null,
                            "otp_blocked": null,
                            "otp_verify": null,
                            "registration_type": "email",
                            "google_id": null,
                            "image_url": "https:\/\/olaticket.com.au\/upload\/users\/1723088508.jpg",
                            "user_info": {
                                "id": 378,
                                "address": "Maitland, Australia",
                                "phone": "425327800",
                                "gender": "Female",
                                "image": "1723088508.jpg",
                                "detail": null,
                                "user_id": 401,
                                "added_by": null,
                                "referred_by": null,
                                "created_at": "2024-08-08T03:21:16.000000Z",
                                "updated_at": "2024-08-08T03:41:48.000000Z",
                                "image_url": "https:\/\/olaticket.com.au\/upload\/users\/1723088508.jpg"
                            }
                        }
                    },
                    {
                        "id": 412,
                        "total_ticket": 1,
                        "price": 0,
                        "discount_amount": 0,
                        "payed_amt": 0,
                        "date": "2024-08-08 05:33:56",
                        "coupon_code": null,
                        "event_id": 198,
                        "user_id": 401,
                        "guest_id": null,
                        "created_at": "2024-08-08T05:33:56.000000Z",
                        "updated_at": "2024-08-08T05:33:56.000000Z",
                        "status": null,
                        "transactionRefNo": null,
                        "classi": null,
                        "attended": 1,
                        "ticket_info": [
                            {
                                "id": 969,
                                "total_ticket": 1,
                                "gst_amt": null,
                                "payable_amt": 0,
                                "booked_id": 412,
                                "ticket_id": 323,
                                "event_id": null,
                                "created_at": "2024-08-08T05:33:52.000000Z",
                                "updated_at": "2024-08-08T05:33:56.000000Z",
                                "ticket_info": {
                                    "id": 323,
                                    "total": 40,
                                    "type": "free",
                                    "web_show": "yes",
                                    "kind_id": null,
                                    "price": 0,
                                    "remaining": 33,
                                    "booked": 7,
                                    "event_id": 198,
                                    "created_at": "2024-08-08T03:52:17.000000Z",
                                    "updated_at": "2024-08-11T07:40:23.000000Z",
                                    "is_printing": null,
                                    "printing_ticket_number": null,
                                    "printing_ticket_price": null,
                                    "prefix": null,
                                    "bg_image": null,
                                    "paper_setup": null,
                                    "kind_info": null
                                }
                            }
                        ],
                        "booked_by": {
                            "id": 401,
                            "name": "Lalita Swar",
                            "email": "jevixer270@biowey.com",
                            "email_verified_at": null,
                            "role": "user",
                            "status": "active",
                            "created_at": "2024-08-08T03:21:16.000000Z",
                            "updated_at": "2024-08-08T03:34:00.000000Z",
                            "access_token": null,
                            "referral_code": "vLDgBz",
                            "points": null,
                            "otp": null,
                            "otp_send": null,
                            "otp_retry": null,
                            "otp_blocked": null,
                            "otp_verify": null,
                            "registration_type": "email",
                            "google_id": null,
                            "image_url": "https:\/\/olaticket.com.au\/upload\/users\/1723088508.jpg",
                            "user_info": {
                                "id": 378,
                                "address": "Maitland, Australia",
                                "phone": "425327800",
                                "gender": "Female",
                                "image": "1723088508.jpg",
                                "detail": null,
                                "user_id": 401,
                                "added_by": null,
                                "referred_by": null,
                                "created_at": "2024-08-08T03:21:16.000000Z",
                                "updated_at": "2024-08-08T03:41:48.000000Z",
                                "image_url": "https:\/\/olaticket.com.au\/upload\/users\/1723088508.jpg"
                            }
                        }
                    },
                    {
                        "id": 413,
                        "total_ticket": 1,
                        "price": 0,
                        "discount_amount": 0,
                        "payed_amt": 0,
                        "date": "2024-08-11 07:12:00",
                        "coupon_code": null,
                        "event_id": 198,
                        "user_id": 80,
                        "guest_id": null,
                        "created_at": "2024-08-11T07:12:00.000000Z",
                        "updated_at": "2024-08-11T07:12:00.000000Z",
                        "status": null,
                        "transactionRefNo": null,
                        "classi": null,
                        "attended": 0,
                        "ticket_info": [
                            {
                                "id": 984,
                                "total_ticket": 1,
                                "gst_amt": null,
                                "payable_amt": 0,
                                "booked_id": 413,
                                "ticket_id": 323,
                                "event_id": null,
                                "created_at": "2024-08-11T07:11:59.000000Z",
                                "updated_at": "2024-08-11T07:12:00.000000Z",
                                "ticket_info": {
                                    "id": 323,
                                    "total": 40,
                                    "type": "free",
                                    "web_show": "yes",
                                    "kind_id": null,
                                    "price": 0,
                                    "remaining": 33,
                                    "booked": 7,
                                    "event_id": 198,
                                    "created_at": "2024-08-08T03:52:17.000000Z",
                                    "updated_at": "2024-08-11T07:40:23.000000Z",
                                    "is_printing": null,
                                    "printing_ticket_number": null,
                                    "printing_ticket_price": null,
                                    "prefix": null,
                                    "bg_image": null,
                                    "paper_setup": null,
                                    "kind_info": null
                                }
                            }
                        ],
                        "booked_by": {
                            "id": 80,
                            "name": "Sarswati Shah",
                            "email": "sarswatishah12345@gmail.com",
                            "email_verified_at": null,
                            "role": "user",
                            "status": "active",
                            "created_at": "2022-07-30T19:29:19.000000Z",
                            "updated_at": "2024-07-24T02:24:05.000000Z",
                            "access_token": "105517284723016993976",
                            "referral_code": "Xrz85p",
                            "points": null,
                            "otp": null,
                            "otp_send": null,
                            "otp_retry": null,
                            "otp_blocked": null,
                            "otp_verify": null,
                            "registration_type": "email",
                            "google_id": null,
                            "image_url": "https:\/\/olaticket.com.au\/plugins\/user1.png",
                            "user_info": {
                                "id": 80,
                                "address": "Maitidevi",
                                "phone": "9868807402",
                                "gender": "Female",
                                "image": null,
                                "detail": null,
                                "user_id": 80,
                                "added_by": null,
                                "referred_by": null,
                                "created_at": "2022-07-30T19:29:19.000000Z",
                                "updated_at": "2022-07-30T19:30:30.000000Z",
                                "image_url": "https:\/\/olaticket.com.au\/upload\/users"
                            }
                        }
                    },
                    {
                        "id": 414,
                        "total_ticket": 1,
                        "price": 0,
                        "discount_amount": 0,
                        "payed_amt": 0,
                        "date": "2024-08-11 07:12:27",
                        "coupon_code": null,
                        "event_id": 198,
                        "user_id": 80,
                        "guest_id": null,
                        "created_at": "2024-08-11T07:12:27.000000Z",
                        "updated_at": "2024-08-11T07:12:27.000000Z",
                        "status": null,
                        "transactionRefNo": null,
                        "classi": null,
                        "attended": 0,
                        "ticket_info": [
                            {
                                "id": 985,
                                "total_ticket": 1,
                                "gst_amt": null,
                                "payable_amt": 0,
                                "booked_id": 414,
                                "ticket_id": 323,
                                "event_id": null,
                                "created_at": "2024-08-11T07:12:26.000000Z",
                                "updated_at": "2024-08-11T07:12:27.000000Z",
                                "ticket_info": {
                                    "id": 323,
                                    "total": 40,
                                    "type": "free",
                                    "web_show": "yes",
                                    "kind_id": null,
                                    "price": 0,
                                    "remaining": 33,
                                    "booked": 7,
                                    "event_id": 198,
                                    "created_at": "2024-08-08T03:52:17.000000Z",
                                    "updated_at": "2024-08-11T07:40:23.000000Z",
                                    "is_printing": null,
                                    "printing_ticket_number": null,
                                    "printing_ticket_price": null,
                                    "prefix": null,
                                    "bg_image": null,
                                    "paper_setup": null,
                                    "kind_info": null
                                }
                            }
                        ],
                        "booked_by": {
                            "id": 80,
                            "name": "Sarswati Shah",
                            "email": "sarswatishah12345@gmail.com",
                            "email_verified_at": null,
                            "role": "user",
                            "status": "active",
                            "created_at": "2022-07-30T19:29:19.000000Z",
                            "updated_at": "2024-07-24T02:24:05.000000Z",
                            "access_token": "105517284723016993976",
                            "referral_code": "Xrz85p",
                            "points": null,
                            "otp": null,
                            "otp_send": null,
                            "otp_retry": null,
                            "otp_blocked": null,
                            "otp_verify": null,
                            "registration_type": "email",
                            "google_id": null,
                            "image_url": "https:\/\/olaticket.com.au\/plugins\/user1.png",
                            "user_info": {
                                "id": 80,
                                "address": "Maitidevi",
                                "phone": "9868807402",
                                "gender": "Female",
                                "image": null,
                                "detail": null,
                                "user_id": 80,
                                "added_by": null,
                                "referred_by": null,
                                "created_at": "2022-07-30T19:29:19.000000Z",
                                "updated_at": "2022-07-30T19:30:30.000000Z",
                                "image_url": "https:\/\/olaticket.com.au\/upload\/users"
                            }
                        }
                    },
                    {
                        "id": 415,
                        "total_ticket": 1,
                        "price": 0,
                        "discount_amount": 0,
                        "payed_amt": 0,
                        "date": "2024-08-11 07:16:27",
                        "coupon_code": null,
                        "event_id": 198,
                        "user_id": 408,
                        "guest_id": null,
                        "created_at": "2024-08-11T07:16:27.000000Z",
                        "updated_at": "2024-08-11T07:16:27.000000Z",
                        "status": null,
                        "transactionRefNo": null,
                        "classi": null,
                        "attended": 0,
                        "ticket_info": [
                            {
                                "id": 986,
                                "total_ticket": 1,
                                "gst_amt": null,
                                "payable_amt": 0,
                                "booked_id": 415,
                                "ticket_id": 323,
                                "event_id": null,
                                "created_at": "2024-08-11T07:16:26.000000Z",
                                "updated_at": "2024-08-11T07:16:27.000000Z",
                                "ticket_info": {
                                    "id": 323,
                                    "total": 40,
                                    "type": "free",
                                    "web_show": "yes",
                                    "kind_id": null,
                                    "price": 0,
                                    "remaining": 33,
                                    "booked": 7,
                                    "event_id": 198,
                                    "created_at": "2024-08-08T03:52:17.000000Z",
                                    "updated_at": "2024-08-11T07:40:23.000000Z",
                                    "is_printing": null,
                                    "printing_ticket_number": null,
                                    "printing_ticket_price": null,
                                    "prefix": null,
                                    "bg_image": null,
                                    "paper_setup": null,
                                    "kind_info": null
                                }
                            }
                        ],
                        "booked_by": {
                            "id": 408,
                            "name": "Faran",
                            "email": "vahadi2895@biscoine.com",
                            "email_verified_at": null,
                            "role": "user",
                            "status": "active",
                            "created_at": "2024-08-11T06:55:19.000000Z",
                            "updated_at": "2024-08-11T07:02:33.000000Z",
                            "access_token": null,
                            "referral_code": "aNJyDy",
                            "points": null,
                            "otp": null,
                            "otp_send": null,
                            "otp_retry": null,
                            "otp_blocked": null,
                            "otp_verify": null,
                            "registration_type": "email",
                            "google_id": null,
                            "image_url": "https:\/\/olaticket.com.au\/plugins\/user1.png",
                            "user_info": {
                                "id": 385,
                                "address": "Maitland, Australia",
                                "phone": "425327800",
                                "gender": "Female",
                                "image": null,
                                "detail": null,
                                "user_id": 408,
                                "added_by": null,
                                "referred_by": null,
                                "created_at": "2024-08-11T06:55:19.000000Z",
                                "updated_at": "2024-08-11T06:58:09.000000Z",
                                "image_url": "https:\/\/olaticket.com.au\/upload\/users"
                            }
                        }
                    },
                    {
                        "id": 416,
                        "total_ticket": 1,
                        "price": 0,
                        "discount_amount": 0,
                        "payed_amt": 0,
                        "date": "2024-08-11 07:17:07",
                        "coupon_code": null,
                        "event_id": 198,
                        "user_id": 409,
                        "guest_id": null,
                        "created_at": "2024-08-11T07:17:07.000000Z",
                        "updated_at": "2024-08-11T07:17:07.000000Z",
                        "status": null,
                        "transactionRefNo": null,
                        "classi": null,
                        "attended": 0,
                        "ticket_info": [
                            {
                                "id": 987,
                                "total_ticket": 1,
                                "gst_amt": null,
                                "payable_amt": 0,
                                "booked_id": 416,
                                "ticket_id": 323,
                                "event_id": null,
                                "created_at": "2024-08-11T07:17:06.000000Z",
                                "updated_at": "2024-08-11T07:17:07.000000Z",
                                "ticket_info": {
                                    "id": 323,
                                    "total": 40,
                                    "type": "free",
                                    "web_show": "yes",
                                    "kind_id": null,
                                    "price": 0,
                                    "remaining": 33,
                                    "booked": 7,
                                    "event_id": 198,
                                    "created_at": "2024-08-08T03:52:17.000000Z",
                                    "updated_at": "2024-08-11T07:40:23.000000Z",
                                    "is_printing": null,
                                    "printing_ticket_number": null,
                                    "printing_ticket_price": null,
                                    "prefix": null,
                                    "bg_image": null,
                                    "paper_setup": null,
                                    "kind_info": null
                                }
                            }
                        ],
                        "booked_by": {
                            "id": 409,
                            "name": "Sarswati Shah",
                            "email": "sarswatishah303@gmail.com",
                            "email_verified_at": null,
                            "role": "user",
                            "status": "active",
                            "created_at": "2024-08-11T07:16:53.000000Z",
                            "updated_at": "2024-08-11T07:16:53.000000Z",
                            "access_token": "102429553481896251388",
                            "referral_code": null,
                            "points": null,
                            "otp": null,
                            "otp_send": null,
                            "otp_retry": null,
                            "otp_blocked": null,
                            "otp_verify": null,
                            "registration_type": "social_login",
                            "google_id": null,
                            "image_url": "https:\/\/olaticket.com.au\/upload\/users\/1723360714.png",
                            "user_info": {
                                "id": 386,
                                "address": null,
                                "phone": "98688074302",
                                "gender": "Female",
                                "image": "1723360714.png",
                                "detail": null,
                                "user_id": 409,
                                "added_by": null,
                                "referred_by": null,
                                "created_at": "2024-08-11T07:16:53.000000Z",
                                "updated_at": "2024-08-11T07:18:51.000000Z",
                                "image_url": "https:\/\/olaticket.com.au\/upload\/users\/1723360714.png"
                            }
                        }
                    },
                    {
                        "id": 417,
                        "total_ticket": 1,
                        "price": 0,
                        "discount_amount": 0,
                        "payed_amt": 0,
                        "date": "2024-08-11 07:40:23",
                        "coupon_code": null,
                        "event_id": 198,
                        "user_id": 410,
                        "guest_id": null,
                        "created_at": "2024-08-11T07:40:23.000000Z",
                        "updated_at": "2024-08-11T07:40:23.000000Z",
                        "status": null,
                        "transactionRefNo": null,
                        "classi": null,
                        "attended": 0,
                        "ticket_info": [
                            {
                                "id": 988,
                                "total_ticket": 1,
                                "gst_amt": null,
                                "payable_amt": 0,
                                "booked_id": 417,
                                "ticket_id": 323,
                                "event_id": null,
                                "created_at": "2024-08-11T07:40:22.000000Z",
                                "updated_at": "2024-08-11T07:40:23.000000Z",
                                "ticket_info": {
                                    "id": 323,
                                    "total": 40,
                                    "type": "free",
                                    "web_show": "yes",
                                    "kind_id": null,
                                    "price": 0,
                                    "remaining": 33,
                                    "booked": 7,
                                    "event_id": 198,
                                    "created_at": "2024-08-08T03:52:17.000000Z",
                                    "updated_at": "2024-08-11T07:40:23.000000Z",
                                    "is_printing": null,
                                    "printing_ticket_number": null,
                                    "printing_ticket_price": null,
                                    "prefix": null,
                                    "bg_image": null,
                                    "paper_setup": null,
                                    "kind_info": null
                                }
                            }
                        ],
                        "booked_by": {
                            "id": 410,
                            "name": "Karisma Shrestha",
                            "email": "dahohon449@almaxen.com",
                            "email_verified_at": null,
                            "role": "user",
                            "status": "active",
                            "created_at": "2024-08-11T07:40:11.000000Z",
                            "updated_at": "2024-08-11T07:43:37.000000Z",
                            "access_token": null,
                            "referral_code": "vkWFzh",
                            "points": null,
                            "otp": null,
                            "otp_send": null,
                            "otp_retry": null,
                            "otp_blocked": null,
                            "otp_verify": null,
                            "registration_type": "email",
                            "google_id": null,
                            "image_url": "https:\/\/olaticket.com.au\/plugins\/user1.png",
                            "user_info": {
                                "id": 387,
                                "address": null,
                                "phone": null,
                                "gender": null,
                                "image": null,
                                "detail": null,
                                "user_id": 410,
                                "added_by": null,
                                "referred_by": null,
                                "created_at": "2024-08-11T07:40:11.000000Z",
                                "updated_at": "2024-08-11T07:40:11.000000Z",
                                "image_url": "https:\/\/olaticket.com.au\/upload\/users"
                            }
                        }
                    }
                ]
            }
 */