import React, { useState } from 'react';
import { Menu, theme } from 'antd';
import { InboxOutlined, SendOutlined, DeleteOutlined, EditOutlined, FileTextOutlined } from '@ant-design/icons';
import ComposeMail from './ComposeMail';
import { ButtonElm } from '../../../components/Button/ButtonElm';

const MailFilters: React.FC = () => {

    const {
        token: { colorBgLayout }
    } = theme.useToken();

    const [openCompose, setOpenCompose] = useState(false);

    const menuItems = [
        { key: 'inbox', label: 'Inbox', icon: <InboxOutlined /> },
        { key: 'sent', label: 'Sent', icon: <SendOutlined /> },
        { key: 'drafts', label: 'Drafts', icon: <FileTextOutlined /> },
        { key: 'trash', label: 'Trash', icon: <DeleteOutlined /> },
    ];

    const handleCompose = () => {
        setOpenCompose(true);
    };

    const handleMenuClick = (key: string) => {
        console.log(key)
    }

    return (
        <>
            <ComposeMail
                openCompose={openCompose}
                setOpenCompose={setOpenCompose}
            />

            <div style={{ backgroundColor: colorBgLayout }}
                className="w-full h-full px-2 rounded-lg"
            >

                <div className='mx-2'>
                    <ButtonElm
                        block
                        icon={<EditOutlined className='text-lg' />}
                        onClick={handleCompose}
                        className='px-4 py-6 rounded-2xl !w-fit my-4'
                    >
                        Compose
                    </ButtonElm>
                </div>

                <Menu
                    style={{ backgroundColor: colorBgLayout }}
                    mode="vertical"
                    defaultSelectedKeys={['inbox']}
                    onClick={({ key }) => handleMenuClick(key)}
                    className='!w-full !border-transparent font-semibold text-sm'
                    items={menuItems.map((item) => ({
                        key: item.key,
                        icon: item.icon,
                        label: item.label,
                    }))}
                />
            </div>
        </>
    );
};

export default MailFilters;