import React, { useState } from 'react';
import { Button, Input, Layout, Space, Table, theme } from 'antd';
import Title from 'antd/es/typography/Title';
import AddTicket from './AddTicket';
import { ButtonElm } from '../../components';

const { Search } = Input;

const TicketsManage = () => {
    const {
        token: { colorBgContainer, colorText, borderRadiusLG, boxShadow },
    } = theme.useToken();

    // Sample data
    const testArr = Array.from({ length: 20 }, (_, index) => ({
        id: index + 1,
        event: `Concert ${String.fromCharCode(65 + (index % 26))}`,
        type: 'Music',
        kind: 'full package',
        totalTickets: 100 + index * 10,
        remainingTickets: 50 + index * 5,
        bookedTickets: 50 - index * 2,
        pricePerTicket: `$${50 + index}`,
    }));

    const [openAdd, setOpenAdd] = useState(false)
    const [dataSource, setDataSource] = useState(testArr);
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const [searchText, setSearchText] = useState('');

    // Columns for the table with "N/A" fallback
    const columns = [
        {
            title: 'S.N',
            width: 100,
            dataIndex: 'id',
            sorter: (a, b) => a.id - b.id,
            render: (text) => text || 'N/A',
        },
        {
            title: 'Event',
            width: 250,
            dataIndex: 'event',
            render: (text) => text || 'N/A',
        },
        {
            title: 'Type',
            width: 100,
            dataIndex: 'type',
            render: (text) => text || 'N/A',
        },
        {
            title: 'Kind',
            width: 100,
            dataIndex: 'kind',
            render: (text) => text || 'N/A',
        },
        {
            title: 'Total Tickets',
            width: 200,
            dataIndex: 'totalTickets',
            sorter: (a, b) => a.totalTickets - b.totalTickets,
            render: (text) => text || 'N/A',
        },
        {
            title: 'Remaining Tickets',
            width: 200,
            dataIndex: 'remainingTickets',
            sorter: (a, b) => a.remainingTickets - b.remainingTickets,
            render: (text) => text || 'N/A',
        },
        {
            title: 'Booked Tickets',
            width: 200,
            dataIndex: 'bookedTickets',
            sorter: (a, b) => a.bookedTickets - b.bookedTickets,
            render: (text) => text || 'N/A',
        },
        {
            title: 'Price Per Ticket',
            width: 200,
            dataIndex: 'pricePerTicket',
            render: (text) => text || 'N/A',
        },
        {
            title: 'Action',
            width: 150,
            render: () => <Button type="link">Edit</Button>, // Example action button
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
                    <Table
                        columns={columns.map((val) => ({
                            ...val,
                            align: 'center',
                        }))}
                        size='small'
                        virtual
                        scroll={{ x: 1000, y: 600 }}
                        dataSource={dataSource}
                        rowKey="id"
                        pagination={{
                            total: dataSource.length,
                            size: 'large',
                            showSizeChanger: true,
                            onChange: (page, pageSize) => {
                                setCurrentPage(page);
                                setPageSize(pageSize);
                            },
                        }}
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
