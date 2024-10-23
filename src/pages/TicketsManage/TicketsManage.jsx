import React, { useState } from 'react';
import { Input, Layout, Space, Tag, theme, Typography } from 'antd';
import AddTicket from './AddTicket';
import { ButtonElm, CustomTable } from '../../components';
import { noData, upperFirst } from '../../utils/helpers';
import { useGetTicketApi } from '../../apis/ticketManageApi';

const { Text, Title } = Typography;
const { Search } = Input;

const TicketsManage = () => {
    const {
        token: { colorBgContainer, colorText, borderRadiusLG, boxShadow },
    } = theme.useToken();

    // Sample data
    const testArr = Array.from({ length: 20 }, (_, index) => ({
        id: index + index,
        "total": 20 + index,

        "price": index % 2 === 0 ? 10 + index : null,
        "type": index % 2 === 0 ? "paid" : "free",

        "web_show": "yes",
        "kind_id": 10 + index,
        "remaining": 30 - index,
        "booked": 2000 + index,
        "event_id": 198 + index,
        "created_at": "2024-09-02T04:36:28.000000Z",
        "updated_at": "2024-09-02T04:36:28.000000Z",
        "is_printing": null,
        "printing_ticket_number": null,
        "printing_ticket_price": null,
        "prefix": null,
        "bg_image": null,
        "paper_setup": null,
        "kind_info": {
            "id": 10 + index,
            "title": "full package",
            "status": "active",
            "image": null,
            "added_by": 1,
            "created_at": "2022-08-18T18:56:48.000000Z",
            "updated_at": "2022-08-18T18:56:48.000000Z"
        }
    }));

    const { data, isPending } = useGetTicketApi() || {};
    const dataSource = data?.tickets;

    const [openAdd, setOpenAdd] = useState(false)
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const [searchText, setSearchText] = useState('');

    const columns = [
        {
            title: 'S.N',
            width: 100,
            dataIndex: ['ticket', 'id'],
            sorter: (a, b) => a.ticket.id - b.ticket.id,
            render: (text) => (
                <div className='cell-center'>
                    <Text type='secondary'>#<Text>{text}</Text></Text>
                </div>
            ),
        },
        {
            title: 'Price (AUD)',
            width: 120,
            dataIndex: ['ticket', 'price'],
            sorter: (a, b) => a.ticket.price - b.ticket.price,
            render: (price, data) => (
                <div className='cell-center'>
                    {data.ticket.type === "free" ? (
                        <Tag color='green'>{data.ticket.type && upperFirst(data.ticket.type)}</Tag>
                    ) : (
                        <Space direction='horizontal'>
                            <Text strong>${price}</Text>
                            <Text type='secondary'>per ticket</Text>
                        </Space>
                    )}
                </div>
            ),
        },
        {
            title: 'Ticket Availability',
            width: 220,
            render: (data) => (
                <div className='cell-center'>
                    <Space className='mr-auto ml-8 w-full text-start' direction='vertical'>
                        <Space direction='horizontal'>
                            <Text>Remaining:</Text>
                            <Text>{data.ticket.remaining} <Text type='secondary'>tickets</Text></Text>
                        </Space>
                        <Space direction='horizontal'>
                            <Text>Total Tickets:</Text>
                            <Text>{data.ticket.total} <Text type='secondary'>tickets</Text></Text>
                        </Space>
                    </Space>
                </div>
            ),
        },
        {
            title: 'Booked',
            width: 120,
            dataIndex: ['ticket', 'booked'],
            sorter: (a, b) => (a.ticket.booked || 0) - (b.ticket.booked || 0),
            render: (booked) => (
                <div className='cell-center'>
                    {booked ? (
                        <Text>{booked} <Text type='secondary'>tickets</Text></Text>
                    ) : (
                        noData(booked)
                    )}
                </div>
            ),
        },
        {
            title: 'Package',
            dataIndex: ['ticket', 'kind_info', 'title'],
            render: (text) => <div className='cell-center'>{noData(text)}</div>,
        },
    ];



    const handleSearch = (value) => {
        setSearchText(value);
    };

    return (
        <>
            <Space className='mb-5 flex justify-between items-center gap-3'>
                <ButtonElm
                    onClick={() => setOpenAdd(true)}
                >Add Ticket
                </ButtonElm>

            </Space>

            <Layout
                style={{
                    background: colorBgContainer,
                    boxShadow: boxShadow,
                    borderRadius: borderRadiusLG
                }}
            >

                <div className='flex justify-between items-center gap-3 p-6'>
                    <Title level={4} className="text-left" style={{ color: colorText }}>
                        Tickets Management
                    </Title>

                    <Search
                        placeholder="Search tickets"
                        onSearch={handleSearch}
                        style={{ width: 300 }}
                        allowClear
                    />
                </div>


                <div style={{ background: colorBgContainer, borderRadius: borderRadiusLG }}>
                    <CustomTable
                        columns={columns}
                        dataSource={dataSource}
                        loading={isPending}
                        scroll={{ x: 5 * 150, y: 79 * 10 }}
                        pageExist={false}
                        bordered
                    />
                </div>
            </Layout>

            <AddTicket
                openAdd={openAdd}
                setOpenAdd={setOpenAdd}
            />
        </>
    );
};

export default TicketsManage;