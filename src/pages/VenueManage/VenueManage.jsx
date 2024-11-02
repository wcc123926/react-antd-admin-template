import React, { useMemo, useState } from 'react';
import { Input, Layout, Popconfirm, Space, Tag, theme, Tooltip, Typography } from 'antd';
import { useDelVenueApi, useGetVenueApi } from '../../apis/venueManage';
import { ButtonElm, CustomTable } from '../../components';
import AddVenue from '../EventsManage/AddVenue';
import { CiEdit } from 'react-icons/ci';
import { MdDeleteOutline } from 'react-icons/md';
import { useQueryClient } from '@tanstack/react-query';
import { noData } from '../../utils/helpers';
import EditVenue from './EditVenue';

const { Text, Title, Link: AntLink } = Typography;
const { Search } = Input;

const VenueManage = () => {

    const queryClient = useQueryClient();
    const {
        token: { colorBgContainer, colorText, borderRadiusLG, boxShadow },
    } = theme.useToken();

    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(12);
    const [searchVal, setSearchVal] = useState("")
    const [selected, setSelected] = useState(null)
    const [openAdd, setOpenAdd] = useState(false)
    const [openEdit, setOpenEdit] = useState(false)

    const eventParams = {
        pageSize: pageSize,
        page: currentPage,
    }

    const { data, isPending } = useGetVenueApi(eventParams) || {};
    const venueData = data?.data;
    const totalData = data?.total;
    const lastPage = data?.last_page;

    const displayData = useMemo(() => {
        return venueData?.filter((data) => {
            const formattedId = data?.id?.toString() || '';
            const venue = data?.venue?.toString().toLowerCase() || '';
            const address = data?.address?.toString().toLowerCase() || '';
            const capacity = data?.capacity?.toString() || '';
            const contactName = data?.contact_name?.toString().toLowerCase() || '';
            const contactPhone = data?.contact_phone?.toString() || '';
            const contactEmail = data?.contact_email?.toString().toLowerCase() || '';
            const contactWebsite = data?.contact_website?.toString().toLowerCase() || '';
            const status = data?.status?.toString().toLowerCase() || '';
            const searchValue = searchVal?.toLowerCase();

            return (
                formattedId.includes(searchValue) ||
                venue.includes(searchValue) ||
                address.includes(searchValue) ||
                capacity.includes(searchValue) ||
                contactName.includes(searchValue) ||
                contactPhone.includes(searchValue) ||
                contactEmail.includes(searchValue) ||
                contactWebsite.includes(searchValue) ||
                status.includes(searchValue)
            );
        });
    }, [venueData, searchVal]);


    const { mutate: delMutate } = useDelVenueApi();

    const handleEdit = (data) => {
        setSelected(data);
        setOpenEdit(true);
    }

    const handleDelete = (id) => {
        delMutate(id, {
            onSuccess: async () => {
                await queryClient.invalidateQueries({
                    queryKey: ['getVenueApi']
                });
            }
        });
    }

    const columns = [
        {
            title: 'S.N',
            align: "center",
            width: 80,
            dataIndex: 'id',
            sorter: (a, b) => a.id - b.id,
            render: (id) => (
                <div className='cell-center'>
                    <Text type='secondary'>#<Text>{id}</Text></Text>
                </div>
            ),
        },
        {
            title: 'Venue',
            align: "center",
            width: 250,
            dataIndex: 'venue',
            render: (venue) => (
                <div className='cell-center text-center'>{noData(venue)}</div>
            ),
        },
        {
            title: 'Address',
            align: "center",
            width: 300,
            dataIndex: 'address',
            render: (address) => (
                <div className='cell-center text-center'>
                    <div className='line-clamp-2'>{address}</div>
                </div>
            ),
        },
        {
            title: 'Capacity',
            align: "center",
            width: 100,
            dataIndex: 'capacity',
            sorter: (a, b) => a.capacity - b.capacity,
            render: (capacity) => (
                <div className='cell-center'>{capacity}</div>
            ),
        },

        {
            title: 'Contact',
            children: [
                {
                    title: 'Name',
                    dataIndex: 'contact_name',
                    align: 'center',
                    width: 200,
                    render: (contact_name) => (
                        <div className="cell-center text-center">
                            {noData(contact_name)}
                        </div>
                    ),
                },
                {
                    title: 'Phone',
                    dataIndex: 'contact_phone',
                    align: 'center',
                    width: 150,
                    render: (contact_phone) => (
                        <div className="cell-center text-center">
                            {noData(contact_phone)}
                        </div>
                    ),
                },
                {
                    title: 'Email',
                    dataIndex: 'contact_email',
                    align: 'center',
                    width: 250,
                    render: (contact_email) => (
                        <div className="cell-center text-center">
                            {noData(contact_email)}
                        </div>
                    ),
                },
                {
                    title: 'Website',
                    dataIndex: 'contact_website',
                    align: 'center',
                    width: 250,
                    render: (contact_website) => (
                        <div className="cell-center text-center">
                            {contact_website ? (
                                <AntLink href={`https://${contact_website}`} target="_blank" rel="noopener noreferrer">
                                    {contact_website}
                                </AntLink>
                            ) : (
                                noData(contact_website)
                            )}
                        </div>
                    ),
                },
            ],
        },
        {
            title: 'Status',
            align: "center",
            width: 120,
            dataIndex: 'status',
            filters: [
                { text: 'Active', value: 'active' },
                { text: 'Inactive', value: 'inactive' },
            ],
            onFilter: (value, record) => record.status === value,
            render: (status) => (
                <div className='cell-center'>
                    <Tag color={status === 'active' ? 'green' : 'red'}>
                        {status.charAt(0).toUpperCase() + status.slice(1)}
                    </Tag>
                </div>
            ),
        },
        {
            title: 'Action',
            align: "center",
            fixed: 'right',
            width: 100,
            render: (data) => (
                <div className='cell-center'>
                    <Space size='small'>
                        <Tooltip title="Edit">
                            <ButtonElm
                                style={{ padding: '0 5px' }}
                                type="text"
                                onClick={() => handleEdit(data)}
                            >
                                <CiEdit size={20} className='cursor-pointer text-blue-600' />
                            </ButtonElm>
                        </Tooltip>
                        <Tooltip title="Delete">
                            <Popconfirm
                                title="Delete Venue"
                                description="Are you sure you want to delete this venue?"
                                onConfirm={() => handleDelete(data.id)}
                            >
                                <ButtonElm
                                    style={{ padding: '0 5px' }}
                                    type="text"
                                >
                                    <MdDeleteOutline size={20} className='cursor-pointer text-red-500' />
                                </ButtonElm>
                            </Popconfirm>
                        </Tooltip>
                    </Space>
                </div>
            ),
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
                >Add Venue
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
                        Venue Management
                    </Title>

                    <Search
                        placeholder="Search..."
                        onChange={handleSearch}
                        onSearch={(val) => setSearchVal(val)}
                        style={{ width: 300 }}
                        allowClear
                    />
                </div>


                <div style={{ background: colorBgContainer, borderRadius: borderRadiusLG }}>
                    <CustomTable
                        columns={columns}
                        dataSource={displayData}
                        loading={isPending}
                        scroll={{ x: 10 * 190, y: 79 * 10 }}
                        bordered
                        totalData={totalData}
                        lastPage={lastPage}
                        currentPage={currentPage}
                        setCurrentPage={setCurrentPage}
                        pageSize={pageSize}
                        setPageSize={setPageSize}
                    />
                </div>
            </Layout>

            <AddVenue
                openVenueAdd={openAdd}
                setOpenVenueAdd={setOpenAdd}
            />

            <EditVenue
                openVenueEdit={openEdit}
                setOpenVenueEdit={setOpenEdit}
                selected={selected}
                setSelected={setSelected}
            />
        </>
    );
};

export default VenueManage;