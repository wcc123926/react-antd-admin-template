import React, { useState } from 'react';
import { Form, Input, Button, Typography, theme, Layout, FloatButton, Drawer, Switch, Space } from 'antd';
import { logoImg } from '../../assets';
import { useLogin } from '../../apis/authApi';
import { OverlayLoading } from '../../components';
import { IoSettingsOutline } from "react-icons/io5";
import { useDispatch, useSelector } from 'react-redux';
import { themeData } from '../../redux/storage/action';

const { Title } = Typography;

const Login = () => {

    const [form] = Form.useForm();

    const {
        token: { colorBgContainer, colorPrimary, colorText },
    } = theme.useToken();

    const { mutate: loginMutate, isPending: isLoggingIn, isSuccess } = useLogin();

    const [open, setOpen] = useState(false);

    const onFinish = (values) => {
        loginMutate({
            ...values,
            "role": "manager"
        });
        isSuccess && form.resetFields();
    };

    const handleOpenDrawer = () => {
        setOpen(true)
    }

    return (
        <>
            {(isLoggingIn) &&
                <OverlayLoading />
            }

            <FloatButton
                onClick={handleOpenDrawer}
                icon={<IoSettingsOutline />}
            />

            <Layout className="min-h-screen flex items-center justify-center">
                <div className="w-full max-w-md p-8 space-y-8 rounded-lg shadow-lg" style={{ background: colorBgContainer }}>
                    <div className='px-10 text-center'>
                        <img
                            src={logoImg}
                            className='w-full object-contain' alt="OlaTicket"
                        />
                    </div>
                    <Title level={3} className="text-center" style={{ marginTop: 5, color: colorText }}>Manager Login</Title>
                    <Form
                        name="login"
                        initialValues={{ remember: true }}
                        onFinish={onFinish}
                        layout="vertical"
                        form={form}
                    >
                        <Form.Item
                            label="Email"
                            name="email"
                            rules={[
                                { required: true, message: 'Please input your email!' },
                                { type: 'email', message: 'Please enter a valid email!' },
                            ]}
                        >
                            <Input placeholder="Email" />
                        </Form.Item>

                        <Form.Item
                            label="Password"
                            name="password"
                            rules={[{ required: true, message: 'Please input your password!' }]}
                        >
                            <Input.Password placeholder="Password" />
                        </Form.Item>

                        <Form.Item>
                            <Button type="primary" htmlType="submit" className="w-full" style={{ backgroundColor: colorPrimary, borderColor: colorPrimary }}>
                                Login
                            </Button>
                        </Form.Item>
                    </Form>
                </div>

                <LoginSettDrawer
                    open={open}
                    setOpen={setOpen}
                />

            </Layout>
        </>
    );
};

export default Login;


const LoginSettDrawer = ({
    open,
    setOpen,
}) => {

    const dispatch = useDispatch();
    const lightTheme = useSelector((state) => state.storageReducer.lightTheme);

    const onClose = () => {
        setOpen(false);
    };

    const handleTheme = (checked) => {
        dispatch(themeData(!checked));
    }

    return (
        <Drawer
            title={<Title level={4} style={{ margin: 0 }}>Configure</Title>}
            placement="right"
            size={"default"}
            onClose={onClose}
            open={open}
            footer={null}
        >
            <div className='grid grid-cols-2 gap-2'>
                <Space direction='vertical'>
                    <div className='font-medium text-lg'>Dark Theme</div>
                    <Switch
                        onChange={handleTheme}
                        checked={!lightTheme}
                    />
                </Space>
            </div>


        </Drawer>
    );
};
/**
 * 
 antd TOUR, re-charts CHARTS
 */