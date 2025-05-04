import { Checkbox, Form, FormProps, Input, theme, Typography } from "antd"
import { ButtonElm } from "../../components/Button/ButtonElm";
import { RegisterBody } from "../../apis/authApi";
import { Link } from "react-router-dom";
import { scrollToTop } from "../../utils/helpers";
import ThirdParty from "./Login/ThirdParty";

const { Title, Text } = Typography;

const Register = () => {

    interface RegisterFormProps extends RegisterBody {
        agreement: boolean;
        website: string; // Honeypot field
    };

    const [form] = Form.useForm<RegisterFormProps>();

    const {
        token: { colorBgContainer, boxShadow, borderRadius }
    } = theme.useToken();

    // const { mutate: registerMutate, isPending: registerPending } = useRegisterApi();

    const onFormFinish: FormProps<RegisterFormProps>["onFinish"] = async (values) => {
        if (values.website && values.website.trim() !== "") {
            console.warn("Hello Mr bot");
            return;
        }

        console.log(values)
        // registerMutate({
        //     email: values.email,
        //     password: values.password
        // });
    };

    const handleNavToLogin = () => {
        scrollToTop();
    }

    return (
        <div className="flex max-w-[500px] w-full p-2.5 mx-auto flex-col gap-10 justify-center items-center h-full text-clip">
            <div className="z-10 space-y-3 text-center">
                <Title level={1} className="z-10 text-center !font-bold md:!text-5xl" style={{ color: 'white' }}>
                    Sign Up
                </Title>
                <Text className="!text-lg z-10" style={{ color: 'white' }} >
                    Use these awesome forms to login or create new account in your project.
                </Text>
            </div>

            <div
                style={{
                    backgroundColor: colorBgContainer,
                    boxShadow: boxShadow,
                    borderRadius: borderRadius
                }}
                className='flex flex-col justify-start items-center mt-4 w-full z-10 p-6 shadow-md'
            >
                <Text className="!text-xl font-semibold mb-6">
                    Register With
                </Text>

                <ThirdParty />

                <div className="relative w-full mb-8 flex items-center">
                    <div className="flex-grow h-[1px] bg-gradient-to-r from-5% from-colorBgContainer to-colorPrimary" />
                    <Text type="secondary" className="px-4 font-semibold">Or</Text>
                    <div className="flex-grow h-[1px] bg-gradient-to-l from-5% from-colorBgContainer to-colorPrimary" />
                </div>

                <Form
                    layout="vertical"
                    form={form}
                    onFinish={onFormFinish}
                    className="w-full"
                    initialValues={{
                        email: null,
                        password: null
                    }}
                    size="large"
                >
                    <Form.Item
                        // label="Name"
                        name="name"
                        rules={[
                            { required: true, message: "Please enter your name." },
                        ]}
                    >
                        <Input placeholder="Name" />
                    </Form.Item>

                    <Form.Item
                        // label="Email"
                        name="email"
                        rules={[
                            { required: true, message: "Please enter your email." },
                            { type: 'email', message: 'Please enter a valid email address' }
                        ]}
                    >
                        <Input placeholder="Email" />
                    </Form.Item>

                    <Form.Item
                        // label="Password"
                        name="password"
                        rules={[
                            { required: true, message: "Please enter your password." },
                            { min: 6, message: "Password must be at least 6 characters long." },
                            {
                                pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$/,
                                message: "Password must contain at least one uppercase letter, one lowercase letter, and one number"
                            }
                        ]}
                    >
                        <Input.Password placeholder="Password" />
                    </Form.Item>

                    <Form.Item
                        name="website"
                        className="hidden"
                    >
                        <Input type="text" tabIndex={-1} autoComplete="off" />
                    </Form.Item>


                    <Form.Item
                        name="agreement"
                        valuePropName="checked"
                        rules={[
                            {
                                validator: (_, value) =>
                                    value ? Promise.resolve() : Promise.reject('Please accept the terms and conditions'),
                            },
                        ]}
                    >
                        <Checkbox>I agree the Terms and Conditions</Checkbox>
                    </Form.Item>

                    <div className="mt-6">
                        <ButtonElm
                            // loading={registerPending}
                            htmlType="submit"
                            className="w-full"
                        >
                            Sign Up
                        </ButtonElm>
                    </div>
                </Form>


                <Text className="mt-4 font-medium">
                    <Text type="secondary">Already have an account?{" "}</Text>
                    <Link
                        to={'/auth/login'}
                        onClick={handleNavToLogin}
                    >Sign In</Link>
                </Text>
            </div>
        </div>
    )
}

export default Register;