import { Empty, Layout } from 'antd';
import { useNavigate } from 'react-router-dom';
import { ButtonElm } from '../components/Button/ButtonElm';

const { Content } = Layout;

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
                    <span>
                        404 - Page Not Found
                    </span>
                }
            />
            <div>
                <ButtonElm size='large' type="primary" onClick={goHome} className="mt-4">
                    Go to Home
                </ButtonElm>
            </div>
        </Content>
    );
};

export default NotFound;
