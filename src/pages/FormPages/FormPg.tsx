import { Col, DatePicker, Descriptions, DescriptionsProps, Form, FormProps, Input, message, Result, Row, Select, Steps, theme, Typography } from "antd"
import React, { useState } from "react";
import { ButtonElm } from "../../components/Button/ButtonElm";
import { noData } from "../../utils/helpers";
import { FormFieldsType, useAddMultiPageForm } from "../../apis/formApi";
import { useSearchParams } from "react-router-dom";
import dayjs from "dayjs";

const { Title, Text } = Typography;

interface StepDefinition {
    title: string;
    fields: string[];
};

const steps: StepDefinition[] = [
    {
        title: 'User Info',
        fields: ['fname', 'lname', 'dob', 'email', 'password', 'confirmPassword'],
    },
    {
        title: 'Address',
        fields: ['address1', 'address2', 'city', 'state', 'zip'],
    },
    {
        title: 'Socials',
        fields: ['publicEmail', 'bio'],
    },
    {
        title: 'Confirm',
        fields: []
    }
];


const FormUserInfo = () => {
    return (
        <>
            <Title level={4}>About me</Title>
            <>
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
                            <DatePicker
                                style={{ width: '100%' }}
                                disabledDate={(current) => current && current > dayjs().endOf("day")}
                            />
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
                            ]}
                        >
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
            </>
        </>
    );
};

const FormAddress = () => {
    return (
        <>
            <Title level={4}>Address</Title>
            <>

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
                                showSearch
                                optionFilterProp="label"
                                defaultActiveFirstOption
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

            </>
        </>
    );
};

const FormPgThree = () => {
    return (
        <>
            <Title level={4}>Socials</Title>

            <>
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
                    <Input.TextArea rows={4}
                        className="[color-scheme:light] dark:[color-scheme:dark]"
                        placeholder="Say a few words about who you are or what you're working on."
                    />
                </Form.Item>

            </>
        </>
    );
};

const ConfirmDetails: React.FC<{ values: Partial<FormFieldsType> }> = ({
    values
}) => {
    console.log(values)

    const userInfoItems: DescriptionsProps['items'] = [
        {
            key: 'fname',
            label: 'First Name',
            children: noData(values?.fname),
        },
        {
            key: 'lname',
            label: 'Last Name',
            children: noData(values?.lname),
        },
        {
            key: 'dob',
            label: 'Date of Birth',
            children: values?.dob ? dayjs(values.dob).format("YYYY-MM-DD") : noData(values?.dob)
        },
        {
            key: 'email',
            label: 'Account Email',
            children: noData(values?.email),
        },
    ];

    const addressItems: DescriptionsProps['items'] = [
        {
            key: 'address1',
            label: 'Address 1',
            span: "filled",
            children: noData(values?.address1),
        },
        {
            key: 'address2',
            label: 'Address 2',
            span: "filled",
            children: noData(values?.address2),
        },
        {
            key: 'city',
            label: 'City',
            children: noData(values?.city),
        },
        {
            key: 'state',
            label: 'State',
            children: noData(values?.state),
        },
        {
            key: 'zip',
            label: 'ZIP Code',
            children: noData(values?.zip),
        },
    ];

    const socialsItems: DescriptionsProps['items'] = [
        {
            key: 'publicEmail',
            label: 'Public Email',
            span: "filled",
            children: noData(values?.publicEmail),
        },
        {
            key: 'bio',
            label: 'Bio',
            span: "filled",
            children: noData(values?.bio),
        },
    ];

    return (
        <>
            <Title level={4} className="mb-4">Confirm Your Details</Title>
            
            <div className="mb-6">
                <Title level={5} className="mb-2" style={{ color: '#1890ff' }}>1. User Information</Title>
                <Descriptions
                    bordered
                    layout="vertical"
                    size="small"
                    items={userInfoItems}
                />
            </div>
            
            <div className="mb-6">
                <Title level={5} className="mb-2" style={{ color: '#1890ff' }}>2. Address Information</Title>
                <Descriptions
                    bordered
                    layout="vertical"
                    size="small"
                    items={addressItems}
                />
            </div>
            
            <div className="mb-6">
                <Title level={5} className="mb-2" style={{ color: '#1890ff' }}>3. Social Information</Title>
                <Descriptions
                    bordered
                    layout="vertical"
                    size="small"
                    items={socialsItems}
                />
            </div>
            
            <Text type="secondary" className="block mt-6">
                Please review your information above. Click <span className="font-semibold">Submit</span> to complete the process.
            </Text>
        </>
    );
};


const FormSuccessPage: React.FC = () => {

    const [searchParams, setSearchParams] = useSearchParams();

    const handleGoBack = () => {
        const params = new URLSearchParams(searchParams);
        params.delete('state');
        setSearchParams(params)
    };

    return (
        <div >
            <Result
                status="success"
                title="Form Submitted Successfully!"
                subTitle="Thank you for submitting your information. We have received your details."
                extra={[
                    <ButtonElm
                        size="large"
                        onClick={handleGoBack}
                    >
                        Submit Another Form
                    </ButtonElm>
                ]}
            />
        </div>
    );
};


const FormErrorPage: React.FC = () => {

    const [searchParams, setSearchParams] = useSearchParams();

    const handleGoBack = () => {
        const params = new URLSearchParams(searchParams);
        params.delete('state');
        setSearchParams(params)
    };

    return (
        <div >
            <Result
                status="error"
                title="Submission Failed"
                subTitle="An error occurred while submitting your information. Please check your inputs and try again."
                extra={[
                    <ButtonElm
                        onClick={handleGoBack}
                        size="large"
                    >
                        Try Again
                    </ButtonElm>
                ]}
            />
        </div>
    );
};


const FormPg = () => {

    const {
        token: { colorBgContainer, borderRadiusLG, boxShadowTertiary,
        },
    } = theme.useToken();

    const [form] = Form.useForm<FormFieldsType>();
    const formValues = Form.useWatch([], form);
    const [messageAnt, contextHolder] = message.useMessage();
    const [searchParams, setSearchParams] = useSearchParams();

    const successState = searchParams.get("state");

    const { mutate: addMutate, isPending: addPending } = useAddMultiPageForm()
    const [current, setCurrent] = useState(0);

    type StepStautsType = Record<number, 'wait' | 'process' | 'finish' | 'error'>
    const [stepStatuses, setStepStatuses] = useState<StepStautsType>({
        0: 'process',
        1: 'wait',
        2: 'wait',
        3: 'wait',
    });

    const next = async () => {
        const step = steps[current];
        const nextIndex = current + 1;
        try {
            await form.validateFields(step.fields);
            setStepStatuses(s => ({
                ...s,
                [current]: 'finish',
                [nextIndex]: 'process'
            }));
            setCurrent(nextIndex);
        } catch {
            setStepStatuses(s => ({
                ...s,
                [current]: 'error',
            }));
            messageAnt.error("Please fill all required fields in this step");
        }
    };

    const onChange = async (value: number) => {
        if (value > current) {
            let allValid = true;
            for (let i = current; i < value; i++) {
                const step = steps[i];
                try {
                    await form.validateFields(step.fields);
                    setStepStatuses(s => ({
                        ...s,
                        [i]: 'finish',
                    }));
                } catch {
                    setStepStatuses(s => ({
                        ...s,
                        [i]: 'error',
                    }));
                    allValid = false;
                    messageAnt.error(`Please complete step ${i + 1} first`);
                    break;
                }
            }
            if (allValid) {
                setStepStatuses(s => ({
                    ...s,
                    [value]: 'process'
                }));
                setCurrent(value);
            }
        } else {
            for (let i = value + 1; i <= current; i++) {
                setStepStatuses(s => ({
                    ...s,
                    [i]: 'wait',
                }));
            }
            setStepStatuses(s => ({
                ...s,
                [value]: 'process'
            }));
            setCurrent(value);
        }
    };

    const prev = () => {
        const prevIndex = current - 1;
        setStepStatuses(s => ({
            ...s,
            [current]: 'wait',
            [prevIndex]: 'process',
        }));
        setCurrent(prevIndex);
    };

    const items = steps.map((s, i) => ({
        key: s.title,
        title: s.title,
        status: stepStatuses[i],
    }));

    const onFormFinish: FormProps<FormFieldsType>["onFinish"] = (values) => {
        addMutate(values, {
            onSuccess: () => {
                form.resetFields()
                const params = new URLSearchParams();
                params.set("state", "success")
                setSearchParams(params)
            },
            onError: () => {
                const params = new URLSearchParams();
                params.set("state", "error")
                setSearchParams(params)
            }
        })
    }

    const onFinishFailed: FormProps<FormFieldsType>["onFinishFailed"] = (values) => {
        console.log(values)
        messageAnt.error("Please fill all required fields")
    }

    return (
        <>
            {contextHolder}

            <>
                {successState === "success" ? <FormSuccessPage /> :
                    successState === "error" ? <FormErrorPage /> :
                        <Form
                            form={form}
                            layout="vertical"
                            size="large"
                            onFinish={onFormFinish}
                            onFinishFailed={onFinishFailed}
                        >
                            <div className="max-w-4xl mx-auto">

                                <div className="mt-8 mb-10 mx-auto lg:w-10/12">
                                    <Steps
                                        current={current}
                                        items={items}
                                        onChange={onChange}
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
                                    <div className={`${current === 0 ? "" : "hidden"}`}><FormUserInfo /></div>
                                    <div className={`${current === 1 ? "" : "hidden"}`}><FormAddress /></div>
                                    <div className={`${current === 2 ? "" : "hidden"}`}><FormPgThree /></div>
                                    <div className={`${current === 3 ? "" : "hidden"}`}><ConfirmDetails values={formValues} /></div>

                                    <div className="mt-6 flex justify-between items-center gap-3">

                                        <ButtonElm
                                            disabled={!(current > 0) || addPending}
                                            type="default"
                                            size="large"
                                            onClick={() => prev()}
                                        >Previous
                                        </ButtonElm>

                                        {current < steps.length - 1 && (
                                            <ButtonElm
                                                disabled={addPending}
                                                type="primary"
                                                size="large"
                                                onClick={() => next()}
                                            >Next
                                            </ButtonElm>
                                        )}
                                        {current === steps.length - 1 && (
                                            <ButtonElm
                                                loading={addPending}
                                                disabled={addPending}
                                                type="primary"
                                                size="large"
                                                htmlType="submit"
                                            >{addPending ? 'Submitting...' : 'Submit'}
                                            </ButtonElm>
                                        )}
                                    </div>
                                </div>
                            </div>

                        </Form>
                }
            </>
        </>
    )
}

export default FormPg
