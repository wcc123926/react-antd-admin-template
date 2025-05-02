import { Col, DatePicker, Form, Input, message, Row, Select, Steps, theme, Typography } from "antd"
import { useState } from "react";
import { ButtonElm } from "../../components/Button/ButtonElm";

const { Title } = Typography;

const FormUserInfo = () => {
    return (
        <>
            <Title level={3}>About me</Title>
            <Form
                layout="vertical"
                size="large"
            >
                <Row gutter={16}>
                    <Col xs={24} sm={12}>
                        <Form.Item
                            label="First Name"
                            name="fname"
                            rules={[{ required: true, message: 'Please enter your first name' }]}
                        >
                            <Input placeholder="eg.John" />
                        </Form.Item>
                    </Col>
                    <Col xs={24} sm={12}>
                        <Form.Item
                            label="Last Name"
                            name="lname"
                            rules={[{ required: true, message: 'Please enter your last name' }]}
                        >
                            <Input placeholder="eg.Doe" />
                        </Form.Item>
                    </Col>
                </Row>

                <Row gutter={16}>
                    <Col xs={24} sm={12}>
                        <Form.Item label="Date of Birth" name="dob">
                            <DatePicker style={{ width: '100%' }} />
                        </Form.Item>
                    </Col>
                    <Col xs={24} sm={12}>
                        <Form.Item
                            label="Email"
                            name="email"
                            rules={[
                                { required: true, message: 'Please enter your email' },
                                { type: 'email', message: 'Please enter a valid email' }
                            ]}                    >
                            <Input placeholder="john@example.com" />
                        </Form.Item>
                    </Col>
                </Row>

                <Row gutter={16}>
                    <Col xs={24} sm={12}>
                        <Form.Item
                            label="Password"
                            name="password"
                            rules={[
                                { required: true, message: 'Please enter your password.' },
                                { min: 6, message: 'Password must be at least 6 characters long.' },
                                {
                                    pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$/,
                                    message:
                                        'Password must contain at least one uppercase letter, one lowercase letter, and one number.',
                                },
                            ]}                    >
                            <Input.Password placeholder="Password" />
                        </Form.Item>
                    </Col>

                    <Col xs={24} sm={12}>
                        <Form.Item
                            label="Confirm Password"
                            name="confirmPassword"
                            dependencies={['password']}
                            hasFeedback
                            rules={[
                                {
                                    required: true,
                                    message: 'Please confirm your password!',
                                },
                                ({ getFieldValue }) => ({
                                    validator(_, value) {
                                        if (!value || getFieldValue('password') === value) {
                                            return Promise.resolve();
                                        }
                                        return Promise.reject(new Error('The new password that you entered do not match!'));
                                    },
                                }),
                            ]}
                        >

                            <Input.Password placeholder="Confirm Password" />
                        </Form.Item>
                    </Col>
                </Row>
            </Form>
        </>
    );
};

const FormAddress = () => {
    return (
        <>
            <Title level={3}>Address</Title>
            <Form
                layout="vertical"
                size="large"
            >

                <Form.Item
                    label="Address 1"
                    name="address1"
                    rules={[{ required: true, message: 'Please enter your street address' }]}
                >
                    <Input placeholder="123 Main St" />
                </Form.Item>

                <Form.Item
                    label="Address 2"
                    name="address2"
                    rules={[{ required: true, message: 'Please enter your street address' }]}
                >
                    <Input placeholder="456 Main St" />
                </Form.Item>

                <div className="flex flex-col lg:flex-row justify-center items-center gap-x-3">
                    <Form.Item
                        label="City"
                        name="city"
                        className="w-full"
                        rules={[{ required: true, message: 'Please enter your city' }]}
                    >
                        <Input placeholder="New York" />
                    </Form.Item>

                    <div className="w-full flex flex-col md:flex-row justify-center items-center gap-x-3">
                        <Form.Item
                            label="State"
                            name="state"
                            className="w-full"
                            rules={[{ required: true, message: 'Please select your state' }]}
                        >
                            <Select
                                placeholder="Select state"
                                options={[
                                    { label: 'New York', value: 'ny' },
                                    { label: 'California', value: 'ca' },
                                    { label: 'Texas', value: 'tx' }
                                ]}
                            />
                        </Form.Item>
                        <Form.Item
                            label="ZIP Code"
                            name="zip"
                            className="w-full"
                            rules={[{ required: true, message: 'Please enter your ZIP Code.' }]}
                        >
                            <Input placeholder="10001" />
                        </Form.Item>
                    </div>
                </div>

            </Form>
        </>
    );
};

const FormPgThree = () => {
    return (
        <>
            <Title level={3}>Socials</Title>

            <Form
                layout="vertical"
                size="large"
            >
                <Form.Item
                    label="Public Email"
                    name="publicEmail"
                    rules={[
                        { required: true, message: 'Please enter your email' },
                        { type: 'email', message: 'Please enter a valid email' }
                    ]}                    >
                    <Input placeholder="Use an address you don't use frequently" />
                </Form.Item>

                <Form.Item
                    label="Bio"
                    name="bio"
                >
                    <Input.TextArea rows={4} placeholder="Say a few words about who you are or what you're working on." />
                </Form.Item>

            </Form>
        </>
    );
};


const ConfirmDetails = () => {
    return (
        <>
            <Title level={3}>Socials</Title>

        </>
    );
};


const steps = [
    {
        title: 'User Info',
        content: <FormUserInfo />,
    },
    {
        title: 'Address',
        content: <FormAddress />,
    },
    {
        title: 'Socials',
        content: <FormPgThree />,
    },
    {
        title: 'Confirm',
        content: <ConfirmDetails />,
    },
];


const FormPg = () => {

    const {
        token: { colorBgContainer, borderRadiusLG, boxShadowTertiary,
        },
    } = theme.useToken();

    // const description = 'This is a description';
    const [current, setCurrent] = useState(0);

    const next = () => {
        setCurrent(current + 1);
    };

    const prev = () => {
        setCurrent(current - 1);
    };

    const items = steps.map((item) => ({ key: item.title, title: item.title }));

    return (
        <div className="max-w-4xl mx-auto">
            <div className="mt-16 mb-10 mx-auto lg:w-10/12">
                <Steps
                    current={current}
                    items={items}
                    status="finish"
                />
            </div>

            <div
                style={{
                    background: colorBgContainer,
                    boxShadow: boxShadowTertiary,
                    borderRadius: borderRadiusLG,
                }}
                className="flex-grow p-6 mt-6"
            >
                <div >{steps[current].content}</div>
                <div className="flex justify-between items-center gap-3">

                    {/* {current > 0 && ( */}
                    <ButtonElm
                        disabled={!(current > 0)}
                        type="default"
                        size="large"
                        onClick={() => prev()}
                    >Previous
                    </ButtonElm>
                    {/* )} */}

                    {current < steps.length - 1 && (
                        <ButtonElm
                            type="primary"
                            size="large"
                            onClick={() => next()}
                        >Next
                        </ButtonElm>
                    )}
                    {current === steps.length - 1 && (
                        <ButtonElm
                            type="primary"
                            size="large"
                            onClick={() => message.success('Processing complete!')}
                        >Done
                        </ButtonElm>
                    )}
                </div>
            </div>
        </div>
    )
}

export default FormPg
