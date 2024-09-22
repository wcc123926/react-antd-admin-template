import { EyeOutlined } from '@ant-design/icons';
import { Image, Layout, Modal, Table, theme } from 'antd';
import Title from 'antd/es/typography/Title';
import { useState } from 'react';

const testData = [
    {
        "id": 245,
        "image_url": "https://olaticket.com.au/upload/artist/a1676894633.jpg",
        "name": "Sugam Pokharel test test test test test",
        "image": "a1676894633.jpg",
        "detail": "<p>Sugam Pokharel is a Nepalese singer, music composer, songwriter, and radio jockey known for his contribution towards Nepali pop music. His first solo recording, Mero Sansaar (2001), became a top seller in Nepal.</p>",
        "status": "inactive",
        "parent": null,
        "added_by": null,
        "event_id": 198,
        "old_id": 175,
        "created_at": "2024-08-08T03:54:08.000000Z",
        "updated_at": "2024-09-06T04:48:59.000000Z",
    },
    {
        "id": 2,
        "image_url": 'https://dummyimage.com/400x300/00ff00/000',
        "name": "Sugam Pokharel baba",
        "image": "a1676894633.jpg",
        "detail": "<p>Sugam Pokharel is a Nepalese singer, music composer, songwriter, and radio jockey known for his contribution towards Nepali pop music. His first solo recording, Mero Sansaar (2001), became a top seller in Nepal.</p>",
        "status": "inactive",
        "parent": null,
        "added_by": null,
        "event_id": 198,
        "old_id": 175,
        "created_at": "2024-08-08T03:54:08.000000Z",
        "updated_at": "2024-09-06T04:48:59.000000Z",
    },
    {
        "id": 3,
        "image_url": 'https://dummyimage.com/600x400/0000ff/fff',
        "name": "Sugam Pokharel baba",
        "image": "a1676894633.jpg",
        "detail": "<p>Sugam Pokharel is a Nepalese singer, music composer, songwriter, and radio jockey known for his contribution towards Nepali pop music. His first solo recording, Mero Sansaar (2001), became a top seller in Nepal.</p>",
        "status": "inactive",
        "parent": null,
        "added_by": null,
        "event_id": 198,
        "old_id": 175,
        "created_at": "2024-08-08T03:54:08.000000Z",
        "updated_at": "2024-09-06T04:48:59.000000Z",
    },
];


const TableModal = ({
    title,
    loading,
    open,
    setOpen,
}) => {

    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);

    const columns = [
        {
            title: 'S.N',
            width: 100,
            dataIndex: 'id',
            sorter: (a, b) => a.id - b.id,
            render: (text) => <div className='flex justify-center items-center w-full h-full'>{text || "N/A"}</div>,
        },
        {
            title: 'Artist',
            width: 250,
            dataIndex: 'name',
            render: (name, data) => (
                <div className='flex justify-between items-center'>
                    {data?.image_url ?
                        <div className='w-14 flex-shrink-0'>
                            <Image
                                visible={false}
                                src={data?.image_url}
                                alt='Artist'
                                className='w-full aspect-square rounded object-cover object-top'
                                preview={{
                                    mask: <EyeOutlined />
                                }}
                            />
                        </div>
                        : null
                    }
                    <div className='flex-grow'>{name}</div>
                </div>
            )
        },
        {
            title: 'Event',
            width: 250,
            dataIndex: 'event',
            render: (text) => <div className='flex justify-center items-center w-full h-full'>{text || "N/A"}</div>,
        },
        {
            title: 'Name',
            width: 250,
            dataIndex: 'name',
            render: (text) => <div className='flex justify-center items-center w-full h-full'>{text || "N/A"}</div>,
        },
        {
            title: 'Description',
            width: 300,
            dataIndex: 'description',
            render: (text) => <div className='flex justify-center items-center w-full h-full'>{text || "N/A"}</div>,
        },
        {
            title: 'Status',
            width: 150,
            dataIndex: 'status',
            render: (text) => <div className='flex justify-center items-center w-full h-full'>{text || "N/A"}</div>,
        }
    ]


    return (
        <Modal
            title={<Title level={4}>{title}</Title>}
            open={open}
            destroyOnClose={true}
            onCancel={() => setOpen(false)}
            footer={null}
            centered
            width={"100vw"}
        >
            <Table
                columns={columns.map((val) => ({
                    ...val,
                    align: 'center',
                }))}
                size='small'
                className='mt-4'
                virtual
                bordered
                scroll={{ x: 1000, y: 1000 }}
                dataSource={testData}
                rowKey="id"
                pagination={{
                    size: 'large',
                    showSizeChanger: true,
                    onChange: (page, pageSize) => {
                        setCurrentPage(page);
                        setPageSize(pageSize);
                    },
                }}
            />
        </Modal>
    );
};

export default TableModal;
