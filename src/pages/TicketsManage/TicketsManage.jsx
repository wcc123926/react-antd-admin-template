import React, { useState } from 'react';
import { Button, Input, Table, theme } from 'antd';
import Title from 'antd/es/typography/Title';
import AddTicket from './AddTicket';
import { ButtonElm } from '../../components';

const { Search } = Input;

const TicketsManage = () => {
    const {
        token: { colorBgContainer, colorText, borderRadiusLG },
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
            <div className=' p-2 md:p-7 pb-0 md:pb-0 mt-1 md:mt-6 mb-0'>

                <Title level={3} className="text-left" style={{ color: colorText }}>
                    Tickets Management
                </Title>

                <div className=' px-2 py-4 md:p-7' style={{ background: colorBgContainer, borderRadius: borderRadiusLG }}>

                    <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'space-between' }}>
                        <ButtonElm
                            onClick={() => setOpenAdd(true)}
                        >Add Ticket
                        </ButtonElm>
                        <Search
                            placeholder="Search tickets"
                            onSearch={handleSearch}
                            style={{ width: 300 }}
                            allowClear
                        />
                    </div>

                    <div>
                        <Table
                            columns={columns.map((val) => ({
                                ...val,
                                align: 'center',
                            }))}
                            size='small'
                            virtual
                            bordered
                            scroll={{ x: 1000, y: "100%" }}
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
                </div>
            </div>

            <AddTicket
                openAdd={openAdd}
                setOpenAdd={setOpenAdd}
            />
        </>
    );
};

export default TicketsManage;
