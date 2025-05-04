import { Layout, Result, theme } from 'antd';
import { useNavigate } from 'react-router-dom';
import { ButtonElm } from '../components/Button/ButtonElm';
import AuthFooter from '../layout/Footer/AuthFooter';

const { Content } = Layout;

const NotFound = () => {
    const navigate = useNavigate();

    const {
        token: { colorBgLayout }
    } = theme.useToken();

    const goBack = () => {
        navigate(-1);
    };

    return (
        <>
            <Content
                style={{ backgroundColor: colorBgLayout }}
                className="flex-grow w-full bg-amber-600 !h-full flex flex-col justify-center items-center pt-16 gap-3"
            >
                {/* <Empty
                image={Empty.PRESENTED_IMAGE_SIMPLE}
                description={
                    <div>
                        <Title level={1} className='font-semibold text-xl'>404</Title>
                        <Text type='secondary' className='!text-base'>
                            Sorry, the page you visited does not exist.
                        </Text>
                    </div>
                }
            />
            <div>
                <ButtonElm size='large' type="primary" onClick={goBack} className="mt-4">
                    Go Back
                </ButtonElm>
            </div> */}
                <Result
                    status="404"
                    title="404"
                    subTitle="Sorry, the page you visited does not exist."
                    extra={
                        <ButtonElm
                            onClick={goBack}
                            size="large"
                        >
                            Go Back
                        </ButtonElm>
                    }
                />
            </Content>
            <div className='pt-austo'>
                <AuthFooter />
            </div>
        </>
    );
};

export default NotFound;
