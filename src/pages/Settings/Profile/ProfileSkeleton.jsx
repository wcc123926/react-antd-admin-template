import React from 'react';
import { Card, Row, Col, Skeleton, Divider, theme } from 'antd';

const ProfileSkeleton = () => {
    const {
        token: { colorBgContainer },
    } = theme.useToken();

    return (
        <div style={{ backgroundColor: colorBgContainer }} className="edge-spacing py-12 duration-75">
            <Card className="p-4 md:p-8 lg:p-12 space-y-4 md:w-[85%] m-auto rounded-md shadow-md">
                <Row className="mb-4">
                    <Col span={12}>
                        <Skeleton.Input active paragraph={{ rows: 1, width: '100%' }} />
                    </Col>
                </Row>
                <Divider />

                <Row className="flex flex-wrap md:flex-nowrap gap-3 justify-around md:justify-between items-start">
                    <Col lg={{ span: 6 }} className="lg:px-10">
                        <Skeleton.Avatar active size={150} shape="circle" />
                    </Col>

                    <Col md={{ span: 18 }} className="w-full md:pl-4 lg:p-0 space-y-4">
                        {[...Array(2)].map((_, i) => (
                            <div key={i} className="max-w-96 mx-auto lg:mr-auto 2xl:m-0">
                                <Skeleton active className='w-full' />
                            </div>
                        ))}
                        <div className="max-w-96 mx-auto lg:mr-auto 2xl:m-0 flex justify-end items-center">
                            <Skeleton.Button active style={{ width: '24%' }} />
                        </div>
                    </Col>
                </Row>
            </Card>
        </div>
    );
};

export default ProfileSkeleton;
