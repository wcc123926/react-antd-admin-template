import React from 'react';
import { Image, Layout, Table, Tag, theme, Typography } from 'antd';
import { EyeOutlined } from '@ant-design/icons';
import { CustomTable } from '../../../components';

const { Text } = Typography;

const ArtistModal = ({
    dataSource
}) => {

    const {
        token: {
            colorBgContainer,
            borderRadiusLG,
        }
    } = theme.useToken();


    const statusFilters = [
        { text: 'Active', value: 'active' },
        { text: 'Inactive', value: 'inactive' }
    ];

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
                        scroll={{ x: 1000, y: 79 * 10 }}
                        pagination={false}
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
        </>
    );
};

export default ArtistModal;