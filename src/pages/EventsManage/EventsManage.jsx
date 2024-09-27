import React, { useCallback, useMemo, useState } from 'react';
import { Button, Image, Input, Layout, Select, Space, Table, Tag, theme, Tooltip, Typography } from 'antd';
import { ButtonElm, CustomTable } from '../../components';
import AddEvent from './AddEvent';
import { EyeOutlined } from '@ant-design/icons';
import TableModal from './TableModal';
import { useGetEventApi } from '../../apis/eventManageApi';
import dayjs from 'dayjs';
import { FcInfo } from "react-icons/fc";
import { highlightText, noData } from '../../utils/helpers';

const { Text, Title } = Typography;
const { Search } = Input;

const sKey = {
    "Pending": "pending",
    "Completed": "completed",
    "Ongoing": "ongoing",
}

export const tbMdlKey = {
    tickets: "Tickets",
    artist: "Guest/Artists",
    booked: "Booked",
    venue: "Venue Details",
}

const EventsManage = () => {
    const {
        token: { colorBgContainer, colorText, borderRadiusLG, boxShadow },
    } = theme.useToken();

    const searchByOptions = Object.keys(sKey).map(key => ({
        label: key,
        value: sKey[key]
    }));

    const [searchKey, setSearchKey] = useState(sKey.Completed)
    const [searchVal, setSearchVal] = useState("")
    const [selected, setSelected] = useState(null)

    const { data, isPending } = useGetEventApi({
        status: searchKey
    }) || {};

    const eventData = data?.data;

    const fullDateFormat = useCallback((date) => {
        const formattedDate = date ? dayjs(date).format('DD/MM/YYYY h:mm A') : null;
        return formattedDate;
    }, []);

    const displayData = useMemo(() => {
        return eventData?.filter((data) => {
            const formattedId = data?.id?.toString() || '';
            const formattedName = data?.title?.toLowerCase() || '';
            const formattedStart = fullDateFormat(data?.start)?.toLowerCase() || '';
            const formattedEnd = fullDateFormat(data?.end)?.toLowerCase() || '';
            const formattedDetail = data?.detail?.toLowerCase() || '';
            const formattedStatus = data?.status?.toLowerCase() || '';
            const formattedOrganizer = data?.organizer?.toLowerCase() || '';
            const formattedEmail = data?.email?.toLowerCase() || '';
            const formattedPhone = data?.phone?.toLowerCase() || '';
            const formattedVenue = data?.venue?.toLowerCase() || '';
            const searchValue = searchVal?.toLowerCase();

            // Check if searchVal matches any of name, detail, or status
            return (
                formattedId.includes(searchValue) ||
                formattedStart.includes(searchValue) ||
                formattedEnd.includes(searchValue) ||
                formattedName.includes(searchValue) ||
                formattedDetail.includes(searchValue) ||
                formattedStatus.includes(searchValue) ||
                formattedOrganizer.includes(searchValue) ||
                formattedEmail.includes(searchValue) ||
                formattedPhone.includes(searchValue) ||
                formattedVenue.includes(searchValue)
            );
        });
    }, [eventData, searchVal, fullDateFormat]);


    const [openView, setOpenView] = useState({
        open: false,
        title: null
    })
    const [openAdd, setOpenAdd] = useState(false)

    const changeSearchParams = (value) => {
        setSearchKey(value)
    }

    const openDetailModal = ({ title, data }) => {
        setSelected(data);
        setOpenView(prev => ({
            ...prev,
            title,
            open: true
        }));
    }


    const columns = [
        {
            title: 'S.N',
            width: 100,
            align: "center",
            dataIndex: 'id',
            sorter: (a, b) => a.id - b.id,
            render: (text) => (<div className='cell-center'>
                <Text type='secondary'>#<Text>{highlightText(text, searchVal)}</Text></Text>
            </div>)
        },
        {
            title: 'Event',
            width: 300,
            align: "center",
            dataIndex: 'title',
            render: (name, data) => (
                <div className='mx-auto w-full flex justify-between items-center h-full gap-3'>
                    {data?.image_url ? (
                        <div className='ml-2 w-14 flex-shrink-0'>
                            <Image
                                visible={false}
                                src={data?.image_url}
                                alt='Artist'
                                className='w-full aspect-square rounded object-cover object-top'
                                preview={{ mask: <EyeOutlined /> }}
                            />
                        </div>
                    ) : null}
                    <div className='flex-grow text-start flex flex-col gap-0.5 items-start justify-center'>
                        <Text strong>{highlightText(name, searchVal)}</Text>
                        <Text type="secondary">{highlightText(data?.email, searchVal)}</Text>
                    </div>
                </div>
            )
        },
        {
            title: "Organizer",
            width: 200,
            align: "center",
            render: (data) => (
                <div className='cell-center mx-auto w-fit'>
                    <div className='flex flex-col gap-0.5 items-center justify-center'>
                        <Text strong>{highlightText(data.organizer, searchVal)}</Text>
                        <Text type="secondary">{highlightText(data.phone, searchVal)}</Text>
                    </div>
                </div>
            )
        },
        {
            title: 'Date & Time',
            width: 200,
            align: "center",
            render: (data) => (
                <div className='cell-center'>
                    <Space className='mr-auto ml-4 w-full text-start' direction='vertical'>
                        <Space direction='horizontal'>
                            <Text strong>Start:</Text>
                            <Text>{highlightText(fullDateFormat(data.start), searchVal)}</Text>
                        </Space>
                        <Space direction='horizontal'>
                            <Text strong>End:</Text>
                            <Text>{highlightText(fullDateFormat(data.end), searchVal)}</Text>
                        </Space>
                    </Space>
                </div>
            )
        },
        {
            title: "Category",
            width: 150,
            align: "center",
            dataIndex: ["cat_info", "title"],
            render: (data) => (<Text className='cell-center'>{highlightText(data, searchVal)}</Text>)
        },
        Table.EXPAND_COLUMN,
        {
            title: 'Description',
            width: 250,
            align: "center",
            dataIndex: 'detail',
            render: (data) => (
                <div className='cell-center' >
                    <div className='text-center w-full line-clamp-3' dangerouslySetInnerHTML={{ __html: data }} />
                </div>
            ),
        },
        {
            title: 'Venue',
            width: 250,
            align: "center",
            dataIndex: ['venue_info', 'venue'],
            render: (venue, data) => (
                venue ? (
                    <div className='cell-center'>
                        <Space>
                            <div>{highlightText(venue, searchVal)}</div>
                            <Tooltip title={"View Detail"}>
                                <FcInfo
                                    size={20}
                                    onClick={() => openDetailModal({
                                        title: tbMdlKey.venue,
                                        data: data?.venue_info
                                    })}
                                    className='cursor-pointer duration-300'
                                />
                            </Tooltip>
                        </Space>
                    </div>
                ) : (
                    noData()
                )
            )
        },
        {
            title: 'Status',
            width: 100,
            align: "center",
            dataIndex: 'status',
            render: (bool) =>
                <div className='cell-center'>
                    {bool === "active" ?
                        <Tag color="green">Active</Tag> :
                        <Tag color="red">Inactive</Tag>}
                </div>
        },
        {
            title: 'Featured',
            width: 100,
            align: "center",
            dataIndex: 'is_featured',
            render: (bool) =>
                <div className='cell-center'>
                    {!!bool ?
                        <Tag color="green">YES</Tag> :
                        <Tag color="orange">NO</Tag>}
                </div>
        },
        {
            title: 'Popular',
            width: 100,
            align: "center",
            dataIndex: 'is_popular',
            render: (bool) =>
                <div className='cell-center'>
                    {!!bool ?
                        <Tag color="green">YES</Tag> :
                        <Tag color="orange">NO</Tag>}
                </div>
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
                                    title: tbMdlKey.tickets,
                                    data
                                })}
                                className='cursor-pointer duration-300'
                            />
                        </Tooltip>
                    ) : (noData())}
                </div>
            ),
        },
        {
            title: 'Guest/Artists',
            width: 100,
            align: "center",
            dataIndex: 'artist_info',
            render: (data) => (
                <div className='cell-center'>
                    {data?.length ? (
                        <Tooltip title={"View"}>
                            <FcInfo
                                size={20}
                                onClick={() => openDetailModal({
                                    title: tbMdlKey.artist,
                                    data
                                })}
                                className='cursor-pointer duration-300'
                            />
                        </Tooltip>
                    ) : (noData())}
                </div>
            ),
        },
        {
            title: 'Booked',
            width: 100,
            align: "center",
            dataIndex: 'booking_info',
            render: (data) => (
                <div className='cell-center'>
                    {data?.length ? (
                        <Tooltip title={"View"}>
                            <FcInfo
                                size={20}
                                onClick={() => openDetailModal({
                                    title: tbMdlKey.booked,
                                    data
                                })}
                                className='cursor-pointer duration-300'
                            />
                        </Tooltip>
                    ) : (noData())}
                </div>
            ),
        },
        {
            title: 'Action',
            fixed: 'right',
            width: 100,
            align: "center",
            render: () => (
                <div className='cell-center'><Button type="link">Edit</Button></div>
            )
        },
    ];


    const handleSearch = (e) => {
        setSearchVal(e.target.value);
    };

    return (
        <>
            <Space className='mb-5 flex justify-between items-center gap-3'>
                <ButtonElm
                    onClick={() => setOpenAdd(true)}
                >Add Event
                </ButtonElm>
            </Space>

            <Layout
                style={{
                    background: colorBgContainer,
                    boxShadow: boxShadow,
                    borderRadius: borderRadiusLG
                }}
            >
                <div className='flex justify-between flex-wrap items-center gap-3 p-6'>
                    <Title level={4} className="text-left" style={{ color: colorText }}>
                        Events Management
                    </Title>

                    <Space className='flex-wrap'>
                        <Space>
                            <Text strong>Search By:</Text>
                            <Select
                                className='w-28'
                                placeholder="Search by..."
                                onChange={changeSearchParams}
                                value={searchKey}
                                options={searchByOptions}
                            />
                        </Space>

                        <Search
                            placeholder="Search tickets"
                            onChange={handleSearch}
                            onSearch={(val) => setSearchVal(val)}
                            className='w-full md:w-72'
                            allowClear
                        />
                    </Space>
                </div>

                <div>
                    <CustomTable
                        columns={columns}
                        loading={isPending}
                        dataSource={displayData}
                        scroll={{ x: 12 * 200, y: 79 * 10 }}
                        expandable={{
                            columnWidth: 30,
                            expandedRowRender: (record) => (
                                <div className='cell-center' >
                                    <div className='text-center w-full' dangerouslySetInnerHTML={{ __html: record.detail }} />
                                </div>
                            ),
                        }}
                    />
                </div>
            </Layout>

            <AddEvent
                searchKey={searchKey}
                openAdd={openAdd}
                setOpenAdd={setOpenAdd}
            />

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

export default EventsManage;
