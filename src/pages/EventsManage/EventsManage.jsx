import React, { useState } from 'react';
import { Button, Input, Table, theme } from 'antd';
import Title from 'antd/es/typography/Title';
import { ButtonElm } from '../../components';
import AddEvent from './AddEvent';
import { displayDate } from '../../utils/helpers';

const { Search } = Input;

const EventsManage = () => {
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



    const columns = [
        {
            title: 'S.N',
            width: 100,
            dataIndex: 'id',
            sorter: (a, b) => a.id - b.id,
            render: (text) => text || 'N/A',
        },
        {
            title: 'Events Category',
            width: 250,
            dataIndex: 'eventCategory',
            render: (text) => text || 'N/A',
        },
        {
            title: 'Title',
            width: 250,
            dataIndex: 'title',
            render: (text) => text || 'N/A',
        },
        {
            title: 'Venue',
            width: 250,
            dataIndex: 'venue',
            render: (text) => text || 'N/A',
        },
        {
            title: 'Start at',
            width: 200,
            dataIndex: 'startDate',
            render: (date) => displayDate(date),
        },
        {
            title: 'Organizer',
            width: 200,
            dataIndex: 'organizer',
            render: (text) => text || 'N/A',
        },
        {
            title: 'Status',
            width: 150,
            dataIndex: 'status',
            render: (text) => text || 'N/A',
        },
        {
            title: 'Featured',
            width: 100,
            dataIndex: 'featured',
            render: (text) => text || 'N/A',
        },
        {
            title: 'Popular',
            width: 100,
            dataIndex: 'popular',
            render: (text) => text || 'N/A',
        },
        {
            title: 'Tickets',
            width: 200,
            dataIndex: 'totalTickets',
            sorter: (a, b) => a.totalTickets - b.totalTickets,
            render: (text) => text || 'N/A',
        },
        {
            title: 'Guest/Artists',
            width: 250,
            dataIndex: 'guests',
            render: (text) => text || 'N/A',
        },
        {
            title: 'Booked',
            width: 150,
            dataIndex: 'bookedTickets',
            sorter: (a, b) => a.bookedTickets - b.bookedTickets,
            render: (text) => text || 'N/A',
        },
        {
            title: 'Created_by',
            width: 200,
            dataIndex: 'createdBy',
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
                    Events Management
                </Title>

                <div className=' px-2 py-4 md:p-7' style={{ background: colorBgContainer, borderRadius: borderRadiusLG }}>

                    <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'space-between' }}>
                        <ButtonElm
                            onClick={() => setOpenAdd(true)}
                        >Add Event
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

            <AddEvent
                openAdd={openAdd}
                setOpenAdd={setOpenAdd}
            />
        </>
    );
};

export default EventsManage;