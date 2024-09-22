import React from 'react';
import { Divider, Form, Input, InputNumber, Layout, Skeleton, Space, theme } from 'antd';

const ProfileSkeleton = () => {
    const {
        token: { colorBorder, colorBgContainer, borderRadiusLG, boxShadow },
    } = theme.useToken();

    return (
        <Layout
            className='xl:w-9/12 2xl:w-8/12 mx-auto'
            style={{
                background: colorBgContainer,
                boxShadow: boxShadow,
                borderRadius: borderRadiusLG,
                padding: '20px',
            }}
        >
            <div
                style={{
                    background: colorBgContainer,
                    borderRadius: borderRadiusLG,
                    padding: '20px',
                }}
            >
                <div className='flex justify-between items-center gap-4 p-6'>
                    <Skeleton.Input style={{ width: 150, height: 24 }} active />
                </div>
                <Divider style={{ margin: 0 }} />

                <Form colon={false} className="space-y-6">
                    <section className='flex flex-wrap lg:flex-nowrap gap-3 justify-around lg:justify-between items-start'>
                        {/* Profile Picture Skeleton */}
                        <div className='lg:px-10 mt-6'>
                            <Skeleton.Image
                                style={{
                                    borderColor: colorBorder,
                                    borderRadius: '50%',
                                    width: 150,
                                    height: 150,
                                }}
                            />
                        </div>

                        {/* Form Fields Skeleton */}
                        <div className='w-full space-y-4 p-6'>
                            <Form.Item
                                label={<Skeleton.Input style={{ width: 100 }} active />}
                                name="name"
                            >
                                <Input disabled />
                            </Form.Item>

                            <Form.Item
                                label={<Skeleton.Input style={{ width: 100 }} active />}
                                name="email"
                            >
                                <Input disabled />
                            </Form.Item>

                            <Form.Item
                                label={<Skeleton.Input style={{ width: 100 }} active />}
                                name="phone"
                            >
                                <Input className='w-full' disabled />
                            </Form.Item>

                            <Form.Item
                                label={<Skeleton.Input style={{ width: 100 }} active />}
                                name="address"
                            >
                                <Input disabled />
                            </Form.Item>

                            <Form.Item
                                label={<Skeleton.Input style={{ width: 100 }} active />}
                                name="password"
                            >
                                <Input disabled />
                            </Form.Item>

                            <Form.Item
                                label={<Skeleton.Input style={{ width: 100 }} active />}
                                name="password_confirmation"
                            >
                                <Input disabled />
                            </Form.Item>

                            <Space className='flex justify-end mt-4'>
                                <Skeleton.Button style={{ width: 120, height: 32 }} active />
                            </Space>
                        </div>
                    </section>
                </Form>
            </div>
        </Layout>
    );
};

export default ProfileSkeleton;
