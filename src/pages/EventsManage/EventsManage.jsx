import React, { useState } from 'react';
import { Button, Input, Layout, Space, Table, Tag, theme, Tooltip } from 'antd';
import Title from 'antd/es/typography/Title';
import { ButtonElm, CustomTable } from '../../components';
import AddEvent from './AddEvent';
import { displayDate } from '../../utils/helpers';
import { EyeOutlined } from '@ant-design/icons';
import TableModal from './TableModal';


const { Search } = Input;

const EventsManage = () => {
    const {
        token: { colorBgContainer, colorText, borderRadiusLG, boxShadow },
    } = theme.useToken();

    // Sample data
    const testArr = Array.from({ length: 20 }, (_, index) => ({
        id: index + 1,
        eventCategory: `Category ${String.fromCharCode(65 + (index % 26))}`, // Example event categories like 'Category A', 'Category B', etc.
        title: `Event Title ${index + 1}`, // Example event titles
        venue: `Venue ${index + 1}`, // Example venues
        startDate: new Date(2024, 8, index + 1).toISOString(), // Sample dates starting from 1st Sept 2024
        organizer: `Organizer ${index + 1}`, // Example organizer names
        status: index % 2 === 0 ? true : false, // Alternates between 'Active' and 'Inactive'
        featured: index % 2 === 0 ? true : false, // Alternates between 'Yes' and 'No'
        popular: index % 3 === 0 ? true : false, // Alternates between 'Yes' and 'No' for popular
        totalTickets: 100 + index * 10, // Total tickets example values
        guests: `Guest ${index + 1}, Artist ${String.fromCharCode(65 + (index % 26))}`, // Example guest and artist names
        bookedTickets: 50 + index * 5, // Example booked tickets
        createdBy: `Admin ${index + 1}`, // Example created by field
    }));


    const [openView, setOpenView] = useState({
        open: false,
        title: null
    })
    const [openAdd, setOpenAdd] = useState(false)
    const [dataSource, setDataSource] = useState(testArr);
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const [searchText, setSearchText] = useState('');


    const openDetailModal = ({ title }) => {
        setOpenView(prev => ({
            ...prev,
            title,
            open: true
        }))
    }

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
            render: (bool) =>
                bool ?
                    <Tag color="green">Active</Tag> :
                    <Tag color="red">Inactive</Tag>
        },
        {
            title: 'Featured',
            width: 100,
            dataIndex: 'featured',
            render: (bool) =>
                bool ?
                    <Tag color="green">Yes</Tag> :
                    <Tag color="red">No</Tag>
        },
        {
            title: 'Popular',
            width: 100,
            dataIndex: 'popular',
            render: (bool) =>
                bool ?
                    <Tag color="green">Yes</Tag> :
                    <Tag color="red">No</Tag>
        },
        {
            title: 'Tickets',
            width: 100,
            dataIndex: 'totalTickets',
            render: () => (
                <Tooltip title={"View"}>
                    <EyeOutlined
                        onClick={() => openDetailModal({ title: "Tickets" })}
                        className='hover:text-primary cursor-pointer duration-300'
                    />
                </Tooltip>
            ),
        },
        {
            title: 'Guest/Artists',
            width: 100,
            dataIndex: 'guests',
            render: () => (
                <Tooltip title={"View"}>
                    <EyeOutlined
                        onClick={() => openDetailModal({ title: "Guest/Artists" })}
                        className='hover:text-primary cursor-pointer duration-300'
                    />
                </Tooltip>
            ),
        },
        {
            title: 'Booked',
            width: 100,
            dataIndex: 'bookedTickets',
            render: () => (
                <Tooltip title={"View"}>
                    <EyeOutlined
                        onClick={() => openDetailModal({ title: "Booked" })}
                        className='hover:text-primary cursor-pointer duration-300'
                    />
                </Tooltip>
            ),
        },
        {
            title: 'Created_by',
            width: 200,
            dataIndex: 'createdBy',
            render: (text) => text || 'N/A',
        },
        {
            title: 'Action',
            fixed: 'right',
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
                <div className='flex justify-between items-center gap-3 p-6'>
                    <Title level={4} className="text-left" style={{ color: colorText }}>
                        Events Management
                    </Title>

                    <Search
                        placeholder="Search tickets"
                        onSearch={handleSearch}
                        style={{ width: 300 }}
                        allowClear
                    />
                </div>

                <div>
                    <CustomTable
                        columns={columns}
                        dataSource={dataSource}
                        setCurrentPage={setCurrentPage}
                        setPageSize={setPageSize}
                    />
                </div>
            </Layout>

            <AddEvent
                openAdd={openAdd}
                setOpenAdd={setOpenAdd}
            />

            <TableModal
                title={openView.title}
                open={openView.open}
                setOpen={setOpenView}
            />
        </>
    );
};

export default EventsManage;
