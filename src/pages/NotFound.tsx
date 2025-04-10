import { Empty, Layout, Typography } from 'antd';
import { useNavigate } from 'react-router-dom';
import { ButtonElm } from '../components/Button/ButtonElm';

const { Content } = Layout;
const { Text, Title } = Typography;

const NotFound = () => {
    const navigate = useNavigate();

    const goHome = () => {
        navigate('/');
    };

    return (
        <Content className="flex-grow w-full flex flex-col justify-center items-center gap-3 h-[80vh]">
            <Empty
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
                <ButtonElm size='large' type="primary" onClick={goHome} className="mt-4">
                    Back to Home
                </ButtonElm>
            </div>
        </Content>
    );
};

export default NotFound;
