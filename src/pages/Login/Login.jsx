import React from 'react';
import { Form, Input, Button, Typography, theme, Layout } from 'antd';
import { logoImg } from '../../assets';
import { useLogin } from '../../apis/authApi';
import { OverlayLoading } from '../../components';

const { Title } = Typography;

const Login = () => {

    const [form] = Form.useForm();

    const {
        token: { colorBgContainer, colorPrimary, colorText },
    } = theme.useToken();

    const { mutate: loginMutate, isPending: isLoggingIn, isSuccess } = useLogin();

    const onFinish = (values) => {
        loginMutate({
            ...values,
            "role": "manager"
        });
        isSuccess && form.resetFields();
    };

    return (
        <>
            {(isLoggingIn) &&
                <OverlayLoading />
            }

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
            </Layout>
        </>
    );
};

export default Login;
