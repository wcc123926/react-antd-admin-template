import { Button, Divider, Form, Image, Input, InputNumber, Space, Upload, message, theme } from 'antd';
import Title from 'antd/es/typography/Title';
import React, { useEffect, useState } from 'react';
import { UploadOutlined } from '@ant-design/icons';
import { useGetProfile, useUpdateProfile, useUploadImg } from '../../../apis/settingsApi';
import ProfileSkeleton from './ProfileSkeleton';
import { ButtonElm, OverlayLoading } from '../../../components';

const Profile = () => {

    const [form] = Form.useForm();

    const {
        token: { colorBgContainer, colorText, colorBorder },
    } = theme.useToken();

    const [isEditing, setIsEditing] = useState(false);
    const [imagePreview, setImagePreview] = useState('');
    const { data: catList, isLoading } = useGetProfile();
    const info = catList?.user_detail;

    const { mutate: uploadMutate } = useUploadImg();
    const { mutate: updateMutate, isPending: isUpdating, isSuccess } = useUpdateProfile();


    useEffect(() => {
        if (info) {
            form.setFieldsValue({
                name: info.name || null,
                email: info.email || null,
                phone: info.user_info?.phone || null,
                address: info.user_info?.address || null,
                gender: info.user_info?.gender || null,
                image: info.image_url || null,
            })
            setImagePreview(info.image_url || '');
        }
    }, [info, form]);


    const handleEdit = () => {
        setIsEditing(true);
    };

    const handleBack = () => {
        setIsEditing(false);
    }

    const handleFormSubmit = (values) => {
        updateMutate(values);
    };

    useEffect(() => {
        if (isSuccess) {
            setIsEditing(false);
        }
    }, [isSuccess])


    const handleImageChange = ({ file }) => {
        if (file) {
            setImagePreview(URL.createObjectURL(file));
            const formData = new FormData();
            formData.append('image', file);
            uploadMutate(formData)
        }
    };



    if (isLoading) {
        return <ProfileSkeleton />;
    }

    return (

        <>
            {(isUpdating) &&
                <OverlayLoading />
            }

            <div className='py-12 px-2 md:px-7 md:py-12 pb-0 md:pb-0 mt-1 md:mt-6 mb-0'>
                <div
                    style={{ background: colorBgContainer }}
                    className='p-4 pb-8 md:p-8 lg:p-12 space-y-4 md:w-[85%] m-auto rounded-md shadow-[0_0_10px_rgba(0,0,0,0.1)]'
                >
                    <div className='flex justify-between items-center gap-4'>
                        <Title level={3} style={{ color: colorText }} className="font-medium text-2xl">Profile</Title>
                        {!isEditing ? (
                            <ButtonElm onClick={handleEdit} >
                                Edit Profile
                            </ButtonElm>
                        ) : ((
                            <ButtonElm type={"default"} variants={{ color: "none" }} onClick={handleBack} >
                                Back
                            </ButtonElm>
                        ))}
                    </div>
                    <Divider />

                    <Form
                        form={form}
                        layout="vertical"
                        onFinish={handleFormSubmit}
                        initialValues={{
                            name: null,
                            email: null,
                            phone: null,
                            address: null,
                            image: null,
                            password: null,
                            password_confirmation: null,
                        }}
                        className="space-y-6"
                    >
                        <section className='flex flex-wrap lg:flex-nowrap gap-3 justify-around lg:justify-between items-start'>
                            {/* Profile Picture Upload */}
                            <div className='lg:px-10'>
                                <div
                                    style={{ borderColor: colorBorder }}
                                    className='relative mt-7 border w-32 md:w-40 lg:w-60 aspect-square rounded-full overflow-hidden'
                                >
                                    <Upload
                                        name="image"
                                        showUploadList={false}
                                        onChange={handleImageChange}
                                        beforeUpload={() => false} // Prevent automatic upload
                                        disabled={!isEditing}
                                        accept="image/*"
                                    >
                                        <Image src={imagePreview} alt='Profile' className='w-full aspect-square object-cover cursor-default object-top' />
                                        {isEditing && (
                                            <div className="group absolute cursor-pointer inset-0 flex items-center justify-center hover:bg-[rgba(0,0,0,0.5)] duration-300">
                                                <UploadOutlined className="text-white text-3xl opacity-0 group-hover:opacity-100 duration-300" />
                                            </div>
                                        )}
                                    </Upload>
                                </div>
                            </div>

                            {/* Form Fields */}
                            <div className='w-full space-y-4'>
                                <Form.Item
                                    label="Name"
                                    name="name"
                                    rules={[{ required: true, message: 'Please enter your name' }]}
                                >
                                    <Input placeholder="Enter your name" readOnly={!isEditing} />
                                </Form.Item>

                                <Form.Item
                                    label="Email"
                                    name="email"
                                    rules={[{ required: true, message: 'Please enter your email' }]}
                                >
                                    <Input placeholder="Enter your email" readOnly disabled={isEditing} />
                                </Form.Item>

                                <Form.Item
                                    label="Phone"
                                    name="phone"
                                    rules={[{ required: true, message: 'Please enter your phone number' }]}
                                >
                                    <InputNumber className='w-full' placeholder="Enter your phone number" readOnly={!isEditing} />
                                </Form.Item>

                                <Form.Item
                                    label="Address"
                                    name="address"
                                    rules={[{ required: true, message: 'Please enter your address' }]}
                                >
                                    <Input placeholder="Enter your address" readOnly={!isEditing} />
                                </Form.Item>

                                {isEditing && (
                                    <>
                                        <Form.Item
                                            label="New Password"
                                            name="password"
                                            rules={[
                                                { min: 8, message: "Password must be at least 8 characters" },
                                                {
                                                    pattern: /[A-Z]/,
                                                    message: "Password must contain at least one uppercase letter",
                                                },
                                                {
                                                    pattern: /[a-z]/,
                                                    message: "Password must contain at least one lowercase letter",
                                                },
                                                {
                                                    pattern: /[!@#$%^&*(),.?":{}|<>]/,
                                                    message: "Password must contain at least one symbol",
                                                }
                                            ]}
                                        >
                                            <Input.Password placeholder="Enter new password" />
                                        </Form.Item>

                                        <Form.Item
                                            label="Confirm Password"
                                            name="password_confirmation"
                                            dependencies={['password']}
                                            rules={[
                                                ({ getFieldValue }) => ({
                                                    required: getFieldValue('password') ? true : false,
                                                    message: 'Please confirm your password',
                                                }),
                                                ({ getFieldValue }) => ({
                                                    validator(_, value) {
                                                        if (!getFieldValue('password')) {
                                                            return Promise.resolve();
                                                        }
                                                        if (value === getFieldValue('password')) {
                                                            return Promise.resolve();
                                                        }
                                                        return Promise.reject(new Error('Passwords do not match!'));
                                                    },
                                                }),
                                            ]}
                                        >
                                            <Input.Password placeholder="Confirm new password" />
                                        </Form.Item>
                                    </>

                                )}

                                {isEditing && (
                                    <Space className='flex justify-end mt-4'>
                                        <ButtonElm htmlType="submit" onClick={handleBack} >
                                            Save Changes
                                        </ButtonElm>
                                    </Space>
                                )}
                            </div>
                        </section>
                    </Form>
                </div >
            </div >
        </>
    );
};

export default Profile;

/**
 {
    "name": "Sarswati Shah",
    "email": "shahsarswati111@gmail.com",
    "user_id": 107,
    "gender": "Female",
    "phone": "9810688654",
    "address": "Maitidevi, Kathmandu",
    "password": "",
    "password_confirmation": "",
    "image": "https://olaticket.com.au/upload/users/1669177901.jpg"
}
 */