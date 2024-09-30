import React, { useState } from 'react';
import { Button, Input, Layout, theme, Typography } from 'antd';
import Title from 'antd/es/typography/Title';
import { noData } from '../../utils/helpers';
import { CustomTable } from '../../components';

const { Text } = Typography;
const { Search } = Input;

const Support = () => {
    const {
        token: { colorBgContainer, colorText, borderRadiusLG, boxShadow },
    } = theme.useToken();

    // Sample data
    const testArr = Array.from({ length: 20 }, (_, index) => ({
        id: index + 1,
        name: `User ${String.fromCharCode(65 + (index % 26))}`, // Sample names like 'User A', 'User B', etc.
        email: `user${index + 1}@example.com`, // Sample emails
        title: `Title ${index + 1}`, // Sample titles
        message: `Message content ${index + 1}`, // Sample message content
        status: index % 2 === 0 ? 'Active' : 'Inactive', // Alternate between 'Active' and 'Inactive'
        reply: index % 2 === 0 ? 'Replied' : 'Pending', // Alternate between 'Replied' and 'Pending'
    }));


    const [searchVal, setSearchVal] = useState("")
    console.log(searchVal)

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
            title: 'Name',
            width: 250,
            dataIndex: 'name',
            render: (text) => noData(text),
        },
        {
            title: 'Email',
            width: 250,
            dataIndex: 'email',
            render: (text) => noData(text),
        },
        {
            title: 'Title',
            width: 250,
            dataIndex: 'title',
            render: (text) => noData(text),
        },
        {
            title: 'Message',
            width: 300,
            dataIndex: 'message',
            render: (text) => noData(text),
        },
        {
            title: 'Status',
            width: 150,
            dataIndex: 'status',
            render: (text) => noData(text),
        },
        {
            title: 'Reply',
            width: 150,
            dataIndex: 'reply',
            render: (text) => noData(text),
        },
        {
            title: 'Action',
            width: 150,
            render: () => <Button type="link">Edit</Button>, // Example action button
        },
    ];


    const handleSearch = (value) => {
        setSearchVal(value);
    };

    return (
        <>
            <Layout
                style={{
                    background: colorBgContainer,
                    boxShadow: boxShadow,
                    borderRadius: borderRadiusLG
                }}
            >
                <div className='flex justify-between items-center gap-3 p-6'>
                    <Title level={4} className="text-left" style={{ color: colorText }}>
                        Support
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
                        // loading={isPending}
                        dataSource={testArr}
                        scroll={{ x: 8 * 200, y: 79 * 10 }}
                    />
                </div>
            </Layout>
        </>
    );
};

export default Support;