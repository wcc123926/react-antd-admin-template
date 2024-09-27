import React from 'react';
import { Layout, Descriptions, Tag, theme, Typography } from 'antd';
import { noData } from '../../../utils/helpers';

const { Link } = Typography;

const VenueModal = ({ dataSource }) => {
    const {
        token: { colorBgContainer, borderRadiusLG },
    } = theme.useToken();

    // Handle no data scenario (if dataSource is null or undefined)
    if (!dataSource) {
        return <div>No Data Available</div>;
    }

    return (
        <Layout
            style={{
                background: colorBgContainer,
                borderRadius: borderRadiusLG,
            }}
        >
            <Descriptions
                bordered
                title={null}
                size="middle"
                column={1}
                layout="horizontal"
            >
                <Descriptions.Item label="Venue">
                    {dataSource.venue || noData()}
                </Descriptions.Item>
                <Descriptions.Item label="Address">
                    {dataSource.address || noData()}
                </Descriptions.Item>
                <Descriptions.Item label="Capacity">
                    {dataSource.capacity || noData()}
                </Descriptions.Item>
                <Descriptions.Item label="Contact Name">
                    {dataSource.contact_name || noData()}
                </Descriptions.Item>
                <Descriptions.Item label="Contact Phone">
                    {dataSource.contact_phone || noData()}
                </Descriptions.Item>
                <Descriptions.Item label="Contact Email">
                    {dataSource.contact_email || noData()}
                </Descriptions.Item>
                <Descriptions.Item label="Contact Website">
                    <Link href={dataSource.contact_website} target="_blank" rel="noopener noreferrer">
                        {dataSource.contact_website || noData()}
                    </Link>
                </Descriptions.Item>
                <Descriptions.Item label="Status">
                    <Tag color={dataSource.status === 'active' ? 'green' : 'red'}>
                        {dataSource.status ? dataSource.status.toUpperCase() : noData()}
                    </Tag>
                </Descriptions.Item>
            </Descriptions>
        </Layout>
    );
};

export default VenueModal;
