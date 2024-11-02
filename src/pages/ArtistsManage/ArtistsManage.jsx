import React, { useMemo, useState } from 'react';
import { Image, Input, Layout, Popconfirm, Space, Table, Tag, theme, Tooltip, Typography } from 'antd';
import Title from 'antd/es/typography/Title';
import { ButtonElm, CustomTable } from '../../components';
import { EyeOutlined } from '@ant-design/icons';
import { useArtistApi, useDelArtistApi } from '../../apis/artistApi';
import { CiEdit } from 'react-icons/ci';
import { MdDeleteOutline } from 'react-icons/md';
import EditArtist from './EditArtist';
import AddArtist from './AddAritst';
import { useQueryClient } from '@tanstack/react-query';

const { Text } = Typography;
const { Search } = Input;


const ArtistsManage = () => {

    const queryClient = useQueryClient();

    const [openAdd, setOpenAdd] = useState(false)
    const [openEdit, setOpenEdit] = useState(false)
    const [searchVal, setSearchVal] = useState("")
    const [selected, setSelected] = useState(null)

    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(12)

    const {
        token: {
            colorBgContainer,
            colorText,
            borderRadiusLG,
            boxShadow
        }
    } = theme.useToken();

    const { mutate: delMutate } = useDelArtistApi();

    const eventParams = {
        pageSize: pageSize,
        page: currentPage,
    }

    const { data, isPending } = useArtistApi(eventParams) || {};

    const artistData = data?.data;
    const totalData = data?.total;
    const lastPage = data?.last_page;

    const displayData = useMemo(() => {
        return artistData?.filter((data) => {
            const formattedId = data?.id?.toString() || '';
            const formattedName = data?.name?.toLowerCase() || '';
            const formattedDetail = data?.detail?.toLowerCase() || '';
            const formattedStatus = data?.status?.toLowerCase() || '';
            const searchValue = searchVal?.toLowerCase();

            // Check if searchVal matches any of name, detail, or status
            return (
                formattedId.includes(searchValue) ||
                formattedName.includes(searchValue) ||
                formattedDetail.includes(searchValue) ||
                formattedStatus.includes(searchValue)
            );
        });
    }, [artistData, searchVal]);


    const statusFilters = [
        { text: 'Active', value: 'active' },
        { text: 'Inactive', value: 'inactive' }
    ];

    const handleEdit = (data) => {
        setSelected(data);
        setOpenEdit(true);
    }

    const handleDelete = (id) => {
        delMutate(id, {
            onSuccess: async () => {
                await queryClient.invalidateQueries({
                    queryKey: ['artistApi']
                });
            }
        });
    }

    const columns = [
        {
            title: 'S.N',
            align: "center",
            width: 100,
            dataIndex: 'id',
            sorter: (a, b) => a.id - b.id,
            render: (text) => (<div className='cell-center'>
                <Text type='secondary'>#<Text>{text}</Text></Text>
            </div>)
        },
        {
            title: 'Artist',
            align: "center",
            width: 250,
            dataIndex: 'name',
            render: (name, data) => (
                <div className='flex justify-between items-center w-full h-full gap-3'>
                    {data?.image_url ?
                        <div className='ml-2 w-14 flex-shrink-0'>
                            <Image
                                visible={false}
                                src={data?.image_url}
                                alt='Artist'
                                className='w-full aspect-square rounded object-cover object-top'
                                preview={{
                                    mask: <EyeOutlined />
                                }}
                            />
                        </div>
                        : null
                    }
                    <div className='flex-grow text-start'>{name}</div>
                </div>
            )
        },
        Table.EXPAND_COLUMN,
        {
            title: 'Description',
            align: "center",
            dataIndex: 'detail',
            render: (data) => (
                <div className='cell-center' >
                    <div className='text-center w-full line-clamp-3' dangerouslySetInnerHTML={{ __html: data }} />
                </div>
            ),
        },
        {
            title: 'Status',
            align: "center",
            width: 150,
            dataIndex: 'status',
            filters: statusFilters, // Add filters for status
            onFilter: (value, record) => record.status === value,
            render: (str) => (
                <div className='cell-center'>
                    {str === "active" ?
                        <Tag color="green">Active</Tag> :
                        <Tag color="red">Inactive</Tag>
                    }
                </div>
            ),
        },
        {
            title: 'Action',
            fixed: 'right',
            align: "center",
            width: 100,
            render: (data) => (
                <div className='cell-center'>
                    <Space size={'small'}>
                        <Tooltip title="Edit">
                            <ButtonElm
                                style={{ padding: '0 5px' }}
                                type={"text"}
                                onClick={() => handleEdit(data)}
                            >
                                <CiEdit
                                    size={20}
                                    className='cursor-pointer text-blue-600'
                                />
                            </ButtonElm>
                        </Tooltip>

                        <Tooltip title="Delete">
                            <Popconfirm
                                title="Delete Event"
                                description="Are you sure you want to delete this event?"
                                onConfirm={() => handleDelete(data.id)}
                                onOpenChange={() => console.log('open change')}
                            >
                                <ButtonElm
                                    style={{ padding: '0 5px' }}
                                    type={"text"}
                                >
                                    <MdDeleteOutline
                                        size={20}
                                        className='cursor-pointer text-red-500'
                                    />
                                </ButtonElm>
                            </Popconfirm>
                        </Tooltip>
                    </Space>
                </div>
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
                >Add Aritst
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
                        Artist Management
                    </Title>

                    <Search
                        placeholder="Search by name, or detail"
                        onChange={handleSearch}
                        onSearch={(val) => setSearchVal(val)}
                        style={{ width: 300 }}
                        allowClear
                    />
                </div>

                <div>
                    <CustomTable
                        columns={columns}
                        loading={isPending}
                        dataSource={displayData}
                        scroll={{ x: 1000, y: 79 * 10 }}
                        expandable={{
                            columnWidth: 30,
                            expandedRowRender: (record) => (
                                <div className='cell-center' >
                                    <div className='text-center w-full' dangerouslySetInnerHTML={{ __html: record.detail }} />
                                </div>
                            ),
                        }}
                        totalData={totalData}
                        lastPage={lastPage}
                        currentPage={currentPage}
                        setCurrentPage={setCurrentPage}
                        pageSize={pageSize}
                        setPageSize={setPageSize}
                    />
                    {/* <Table
                        columns={columns}
                        size="small"
                        virtual
                        dataSource={displayData}
                        scroll={{ x: 1000, y: 700 }}
                        rowKey={"id"}
                        pagination={{
                            size: 'large',
                            showSizeChanger: true,
                        }}
                        expandable={{
                            columnWidth: 30,
                            expandedRowRender: (record) => (
                                <div className='cell-center' >
                                    <div className='text-center w-full' dangerouslySetInnerHTML={{ __html: record.detail }} />
                                </div>
                            ),
                        }}
                    /> */}
                </div>
            </Layout>

            <AddArtist
                openAdd={openAdd}
                setOpenAdd={setOpenAdd}
            />

            <EditArtist
                openEdit={openEdit}
                setOpenEdit={setOpenEdit}
                selected={selected}
                setSelected={setSelected}
            />
        </>
    );
};

export default ArtistsManage;