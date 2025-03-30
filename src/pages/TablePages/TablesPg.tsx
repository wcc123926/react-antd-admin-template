import { useCallback, useMemo, useState } from 'react';
import { Image, Input, Layout, Select, Space, Table, Tag, theme, Typography } from 'antd';
import { EyeOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import CustomTable from '../../components/Table/CustomTable';


const { Text, Title, Paragraph } = Typography;
const { Search } = Input;

const sKey = {
    "Pending": "pending",
    "Shipped": "Shipped",
    "Delivered": "Delivered",
} as const;


// export const tbMdlKey = {
//     tickets: "Tickets",
//     artist: "Guest/Artists",
//     booked: "Booked",
//     venue: "Venue Details",
// }

const TablesPg = () => {

    const isPending = false;

    const {
        token: { colorBgContainer, colorText, borderRadiusLG, boxShadow },
    } = theme.useToken();

    const searchByOptions = Object.keys(sKey).map(key => ({
        label: key,
        value: sKey[key]
    }));

    const [searchKey, setSearchKey] = useState(sKey.Ongoing)
    const [searchVal, setSearchVal] = useState("")

    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);


    const fakeSalesData = Array.from({ length: 70 }, (_, index) => ({
        id: index + 1,
        title: `Product Sale ${index + 1}`,
        image_url: `https://picsum.photos/150?random=${index + 1}`,
        organizer: `Sales Rep ${index + 1}`,
        phone: `98${Math.floor(10000000 + Math.random() * 90000000)}`,
        email: `repSalesman${index + 1}69@sales.com`,
        start: dayjs().subtract(index, 'day').toISOString(),
        end: dayjs().add(index, 'day').toISOString(),
        category: `Category ${index % 5 + 1}`,
        detail: `Example product description for sale ${index + 1}. Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid, fuga optio. Nostrum eius a placeat vel quis laboriosam consequuntur, excepturi necessitatibus sunt. Officia labore pariatur cupiditate blanditiis. Veniam velit vel minus consequatur beatae dicta illum nam harum deserunt totam, eveniet vero itaque esse doloremque hic molestias architecto laboriosam adipisci, ut ex similique dolorem autem? Eveniet aspernatur magni reprehenderit nobis nihil molestiae commodi, doloribus, ea vitae ex dignissimos provident libero labore ipsa nemo possimus alias vero mollitia eum ad! Aliquam exercitationem recusandae error, sapiente ab nam debitis sed at. Earum, maxime.`,
        venue: `Store Location ${index % 3 + 1}`,
        status: index % 3 === 0 ? true : false,
        is_featured: index % 2 === 0,
        is_popular: index % 4 === 0,
    }));

    const totalData = fakeSalesData?.length || 0;

    const fullDateFormat = useCallback((date) => {
        const formattedDate = date ? dayjs(date).format('DD/MM/YYYY h:mm A') : null;
        return formattedDate;
    }, []);

    const displayData = useMemo(() => {
        const lowerCaseSearch = searchVal?.toLowerCase();

        return fakeSalesData?.filter((data) => {
            const formattedStart = fullDateFormat(data?.start);
            const formattedEnd = fullDateFormat(data?.end);

            const fieldsToCheck = [
                data?.id?.toString(),
                data?.title?.toLowerCase(),
                formattedStart,
                formattedEnd,
                data?.detail?.toLowerCase(),
                data?.status ? "true" : "false", // Convert boolean to string
                data?.organizer?.toLowerCase(),
                data?.email?.toLowerCase(),
                data?.phone?.toLowerCase(),
                data?.venue?.toLowerCase(),
            ];

            // Check if any field matches the search value
            return fieldsToCheck.some((field) => field?.includes(lowerCaseSearch));
        });
    }, [fakeSalesData, searchVal, fullDateFormat]);


    const changeSearchParams = (value) => {
        setSearchKey(value);
        setCurrentPage(1);
    }

    const columns = [
        {
            title: 'S.N',
            width: 100,
            dataIndex: 'id',
            align: "center",
            sorter: (a, b) => a.id - b.id,
            render: (text) => (<div className='cell-center'>
                <Text type='secondary'>#<Text>{text}</Text></Text>
            </div>)
        },
        {
            title: 'Product',
            width: 300,
            dataIndex: 'title',
            sorter: (a, b) => a.title.localeCompare(b.title), // String sorting
            align: "center",
            render: (title, data) => (
                <div className='flex justify-between items-center w-full h-full gap-3'>
                    {data?.image_url ?
                        <div className='ml-2 w-14 flex-shrink-0'>
                            <Image
                                visible={false}
                                src={data?.image_url}
                                alt='Product'
                                className='w-full aspect-square rounded object-cover object-top'
                                preview={{
                                    mask: <EyeOutlined />,
                                    maskClassName: "rounded"
                                }}
                            />
                        </div>
                        : null
                    }
                    <div className='flex-grow text-start flex flex-col gap-0.5 items-start justify-center'>
                        <Text strong>{highlightText(title, searchVal)}</Text>
                        <Text type="secondary">{highlightText(data?.email, searchVal)}</Text>
                    </div>
                </div>
            ),
        },
        {
            title: 'Sales Rep',
            width: 200,
            dataIndex: 'organizer',
            sorter: (a, b) => a.organizer.localeCompare(b.organizer), // String sorting
            align: "center",
            render: (organizer, data) => (
                <div className='cell-center mx-auto w-fit'>
                    <div className='flex flex-col gap-0.5 items-center justify-center'>
                        <Text strong>{highlightText(organizer, searchVal)}</Text>
                        <Text type="secondary">{highlightText(data.phone, searchVal)}</Text>
                    </div>
                </div>
            )
        },
        {
            title: 'Date & Time',
            width: 200,
            align: "center",
            sorter: (a, b) => new Date(a.start) - new Date(b.start),
            render: (data) => (
                <div className='cell-center'>
                    <Space className='mr-auto ml-4 w-full text-start' direction='vertical'>
                        <Space direction='horizontal'>
                            <Text strong>Start:</Text>
                            <Text>{highlightText(fullDateFormat(data.start), searchVal)}</Text>
                        </Space>
                        <Space direction='horizontal'>
                            <Text strong>End:</Text>
                            <Text>{highlightText(fullDateFormat(data.end), searchVal)}</Text>
                        </Space>
                    </Space>
                </div>
            ),
        },
        {
            title: "Category",
            width: 150,
            dataIndex: 'category',
            sorter: (a, b) => a.category.localeCompare(b.category),
            align: "center",
            render: (data) => (<Text className='cell-center'>{highlightText(data, searchVal)}</Text>)
        },
        Table.EXPAND_COLUMN,
        {
            title: 'Description',
            width: 300,
            dataIndex: 'detail',
            align: "center",
            render: (data) => (
                <div className='cell-center'>
                    <Paragraph>
                        <span className='text-center w-full line-clamp-3'>{highlightText(data, searchVal)}</span>
                    </Paragraph>
                </div>
            ),
        },
        {
            title: 'Venue',
            width: 250,
            dataIndex: 'venue',
            align: "center",
            render: (venue: string) =>
                <div className='cell-center'>
                    <Text>
                        <span>{venue}</span>
                    </Text>
                </div>
        },
        {
            title: 'Status',
            width: 100,
            dataIndex: 'status',
            align: "center",
            sorter: (a, b) => a.status - b.status, // Boolean sorting
            render: (status) => (
                <div className='cell-center'>
                    {status ?
                        <Tag color="green">Active</Tag> :
                        <Tag color="red">Inactive</Tag>}
                </div>
            )
        },
        {
            title: 'Featured',
            width: 100,
            dataIndex: 'is_featured',
            sorter: (a, b) => a.status - b.status, // Boolean sorting
            align: "center",
            render: (isFeatured) => (
                <div className='cell-center'>
                    <Tag color={isFeatured ? "green" : "orange"}>
                        {isFeatured ? "Yes" : "No"}
                    </Tag>
                </div>
            ),
        },
        {
            title: 'Popular',
            width: 100,
            dataIndex: 'is_popular',
            sorter: (a, b) => a.status - b.status, // Boolean sorting
            align: "center",
            render: (isPopular) => (
                <div className='cell-center'>
                    <Tag color={isPopular ? "green" : "orange"}>
                        {isPopular ? "Yes" : "No"}
                    </Tag>
                </div>
            ),
        },
    ];


    const handleSearch = (e) => {
        setSearchVal(e.target.value);
    };

    return (
        <>
            {/* <Space className='mb-5 flex justify-between items-center gap-3'>
                <ButtonElm
                // onClick={() => setOpenAdd(true)}
                >Add
                </ButtonElm>
            </Space> */}

            <Layout
                style={{
                    background: colorBgContainer,
                    boxShadow: boxShadow,
                    borderRadius: borderRadiusLG
                }}
                className='flex-grow'
            >
                <div className='flex justify-between flex-wrap items-center gap-3 p-6'>
                    <Title level={4} className="text-left" style={{ color: colorText }}>
                        Basic Table
                    </Title>

                    <Space className='flex-wrap'>
                        <Space>
                            <Text strong>Search By:</Text>
                            <Select
                                className='w-32'
                                placeholder="Search by..."
                                onChange={changeSearchParams}
                                value={searchKey}
                                options={searchByOptions}
                            />
                        </Space>

                        <Search
                            placeholder="Search tickets"
                            onChange={handleSearch}
                            onSearch={(val) => setSearchVal(val)}
                            className='w-full md:w-72'
                            allowClear
                        />
                    </Space>
                </div>
                <div>
                    <CustomTable
                        columns={columns}
                        loading={isPending}
                        dataSource={displayData}
                        scroll={{ x: columns.length * 200, y: (79 * 12) + 30 }}
                        expandable={{
                            columnWidth: 30,
                            expandedRowRender: (record) => (
                                <div className='cell-center' >
                                    <div className='text-center w-full' dangerouslySetInnerHTML={{ __html: record.detail }} />
                                </div>
                            ),
                        }}
                        totalData={totalData}
                        currentPage={currentPage}
                        setCurrentPage={setCurrentPage}
                        pageSize={pageSize}
                        setPageSize={setPageSize}
                    />
                </div>
            </Layout>

            {/* <AddEvent
                setSearchKey={setSearchKey}
                openAdd={openAdd}
                setOpenAdd={setOpenAdd}
            />

            <EditEvent
                searchKey={searchKey}
                openEdit={openEdit}
                setOpenEdit={setOpenEdit}
                selected={selected}
                setSelected={setSelected}
            />

            <TableModal
                title={openView.title}
                open={openView.open}
                setOpen={setOpenView}
                selected={selected}
                setSelected={setSelected}
            /> */}
        </>
    );
};

export default TablesPg;
