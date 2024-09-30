import React, { useEffect } from 'react';
import { Empty } from 'antd';
import { useNavigate } from 'react-router-dom';
import { ButtonElm } from '../components';

const NotFound = () => {
    const navigate = useNavigate();

    const goHome = () => {
        navigate('/');
    };

    return (
        <div className="flex-grow w-full flex flex-col justify-center items-center gap-3 h-[80vh]">
            <Empty
                image={Empty.PRESENTED_IMAGE_SIMPLE}
                description={
                    <span>
                        404 - Page Not Found
                    </span>
                }
            />
            <div>
                <ButtonElm type="primary" onClick={goHome} className="mt-4">
                    Go to Home
                </ButtonElm>
            </div>
        </div>
    );
};

export default NotFound;
