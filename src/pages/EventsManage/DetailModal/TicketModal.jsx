import React from 'react';
import { Layout, Space, Tag, theme, Typography } from 'antd';
import { CustomTable } from '../../../components';
import { noData, upperFirst } from '../../../utils/helpers';

const { Text } = Typography;

const TicketModal = ({
    dataSource
}) => {

    const {
        token: {
            colorBgContainer,
            borderRadiusLG,
        }
    } = theme.useToken();

    const columns = [
        {
            title: 'S.N',
            width: 100,
            dataIndex: 'id',
            sorter: (a, b) => a.id - b.id,
            render: (text) => (<div className='cell-center'>
                <Text type='secondary'>#<Text>{text}</Text></Text>
            </div>)
        },
        {
            title: 'Price (AUD)',
            width: 130,
            dataIndex: 'price',
            sorter: (a, b) => a.price - b.price,
            render: (price, data) => (
                <div className='cell-center'>
                    {data.type === "free" ? (
                        <Tag color='green'>{data.type && upperFirst(data.type)}</Tag>
                    ) : (
                        <Space direction='horizontal'>
                            <Text strong>${price}</Text>
                            <Text type='secondary'>per ticket</Text>
                        </Space>
                    )}
                </div>
            )
        },
        {
            title: 'Ticket Availability',
            width: 220,
            render: (data) => (
                <div className='cell-center'>
                    <Space className='mr-auto ml-8 w-full text-start' direction='vertical'>
                        <Space direction='horizontal'>
                            <Text >Remaining:</Text>
                            <Text >{data.remaining}  <Text type='secondary'>tickets</Text></Text>
                        </Space>
                        <Space direction='horizontal'>
                            <Text >Total Tickets:</Text>
                            <Text >{data.total} <Text type='secondary'>tickets</Text></Text>
                        </Space>
                    </Space>
                </div>
            )
        },
        {
            title: 'Booked',
            width: 120,
            dataIndex: 'booked',
            sorter: (a, b) => a.booked - b.booked,
            render: (data) => (
                <div className='cell-center'>
                    {data ? (
                        <Text >{data} <Text type='secondary'>tickets</Text></Text>
                    ) : (
                        noData(data)
                    )}
                </div>
            ),
        },
        {
            title: 'Package',
            // width: 100,
            dataIndex: ['kind_info', 'title'],
            render: (text) => <div className='cell-center'>{noData(text)}</div>,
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
                        scroll={{ x: 5 * 150, y: 69 * 10 }}
                        pagination={false}
                        expandable={false}
                        style={{ width: 5 * 150 }}
                        bordered
                    />
                </div>
            </Layout>
        </>
    );
};

export default TicketModal;