import React, { useMemo, useState } from 'react';
import { Button, Image, Input, Layout, Space, Table, Tag, theme } from 'antd';
import Title from 'antd/es/typography/Title';
import { ButtonElm } from '../../components';
import AddAritst from './AddAritst';
import { EyeOutlined } from '@ant-design/icons';
import { useArtistApi } from '../../apis/artistApi';

const { Search } = Input;


const ArtistsManage = () => {

    const [openAdd, setOpenAdd] = useState(false)
    const [searchVal, setSearchVal] = useState("")

    const {
        token: {
            colorBgContainer,
            colorText,
            borderRadiusLG,
            boxShadow
        }
    } = theme.useToken();

    const { data } = useArtistApi(true) || {};

    const artistData = useMemo(() => (
        data?.artists ? [...data.artists].reverse() : []
    ), [data?.artists]);

    const displayData = useMemo(() => {
        return artistData?.filter((data) => {
            const formattedName = data?.name?.toLowerCase() || '';
            const formattedDetail = data?.detail?.toLowerCase() || '';
            const formattedStatus = data?.status?.toLowerCase() || '';
            const searchValue = searchVal?.toLowerCase();

            // Check if searchVal matches any of name, detail, or status
            return (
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

    // Columns for the table with "N/A" fallback
    const columns = [
        {
            title: 'S.N',
            align: "center",
            width: 100,
            dataIndex: 'id',
            sorter: (a, b) => a.id - b.id,
            render: (data) => <div className='cell-center'>{data || "N/A"}</div>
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
            align: "center",
            width: 150,
            render: () => (
                <div className='cell-center'>
                    <Button type="link">Edit</Button>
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
                        style={{ width: 300 }}
                        allowClear
                    />
                </div>

                <div>
                    {/* <CustomTable
                        columns={columns}
                        dataSource={displayData}
                        scroll={{ x: 1000, y: 1570 }}
                    /> */}
                    <Table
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
                    />
                </div>
            </Layout>

            <AddAritst
                openAdd={openAdd}
                setOpenAdd={setOpenAdd}
            />
        </>
    );
};

export default ArtistsManage;