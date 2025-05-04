import { useCallback, useMemo, useState } from 'react';
import { Image, Input, Popconfirm, Select, Space, Table, Tag, theme, Tooltip, Typography } from 'antd';
import { EyeOutlined, WarningOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import CustomTable from '../../components/Table/CustomTable';
import { noData } from '../../utils/helpers';
import { FcInfo } from 'react-icons/fc';
import { ButtonElm } from '../../components/Button/ButtonElm';
import { CiEdit } from 'react-icons/ci';
import { MdDeleteOutline, MdPowerSettingsNew } from 'react-icons/md';

const { Text, Title } = Typography;
const { Search } = Input;

const sKey = {
    All: "all",
    Active: "active",
    Inactive: "inactive",
    "Out of Stock": "out_of_stock",
    Discontinued: "discontinued",
} as const;

const productAdjectives = ['GoPro HERO6 4K Action Camera - Black', 'Innovative', 'Sleek', 'Vintage', 'Modern', "Heisenberg's", 'Smart'];
const productNouns = ['Gadget', 'Device', 'Tool', 'Accessory', 'Apparel', 'Widget', "Blue Crystals"];
const vendorNames = ['Coffee Traders', 'Beta Tea', 'Babaji Suppliers', 'Gustavo Distributors', 'Blue Yellow Pink'];
const categoryNames = ['Electronics', 'Fashion', 'Home & Garden', 'Sports', 'Toys'];

interface Product {
    id: number;
    title: string;
    image_url: string;
    vendor: string;
    phone: string;
    email: string;
    start: string | null;
    end: string | null;
    category: string;
    detail: string;
    status: boolean;
    is_featured: boolean;
    is_popular: boolean;
    cat_info: { title: string };
    warehouse_info: { warehouse: string };
    stock: number;
    rating: number;
    orders: number;
    productState: 'active' | 'inactive' | 'discontinued';
}

const fakeProducts: Product[] = Array.from({ length: 22 }, (_, index) => {

    function randomFromArray<T>(array: T[]): T {
        return array[Math.floor(Math.random() * array.length)]
    }

    const productName = `${randomFromArray(productAdjectives)} ${randomFromArray(productNouns)}`;
    const vendorName = randomFromArray(vendorNames);
    const categoryName = randomFromArray(categoryNames);

    const stock = Math.floor(Math.random() * 10000);
    const rating = Number((Math.random() * 5).toFixed(1));
    const orders = Math.floor(Math.random() * 10000);

    let productState: 'active' | 'inactive' | 'discontinued';
    if (index % 5 === 0) productState = 'discontinued';
    else if (index % 3 === 0) productState = 'inactive';
    else productState = 'active';

    const res = {
        id: index + 69420,
        title: productName,
        image_url: `https://picsum.photos/150?random=${index + 1}`,
        vendor: vendorName,
        phone: `98${Math.floor(10000000 + Math.random() * 90000000)}`,
        email: `contact@${vendorName.replace(/\s+/g, '').toLowerCase()}.com`,
        start: dayjs().subtract(index, 'day').toISOString(),
        end: index % 7 === 0 ? dayjs().add(index, 'day').toISOString() : null,
        category: categoryName,
        detail: `Detailed description for ${productName}. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.`,
        status: index % 2 === 0, // true means listing is active
        is_featured: index % 3 === 0,
        is_popular: index % 4 === 0,
        cat_info: { title: categoryName },
        warehouse_info: { warehouse: `Store ${index % 3 + 1}` },
        stock,
        rating,
        orders,
        productState,
    };
    return res;
});

const TablesPg: React.FC = () => {
    const [searchKey, setSearchKey] = useState<string>(sKey.All);
    const [searchVal, setSearchVal] = useState<string>("");
    const [currentPage, setCurrentPage] = useState<number>(1);
    const [pageSize, setPageSize] = useState<number>(10);

    const {
        token: { colorBgContainer, colorText, borderRadiusLG, boxShadow },
    } = theme.useToken();

    const searchByOptions = Object.keys(sKey).map((key) => ({
        label: key,
        value: sKey[key as keyof typeof sKey],
    }));

    const totalData = fakeProducts.length;

    const fullDateFormat = useCallback((date: string | undefined): string | null => {
        return date ? dayjs(date).format('DD/MM/YYYY h:mm A') : null;
    }, []);

    const displayData = useMemo(() => {
        const lowerCaseSearch = searchVal?.toLowerCase();

        return fakeProducts.filter((data) => {
            if (searchKey !== sKey.All && data.productState !== searchKey) {
                return false;
            }

            const formattedStart = data.start ? fullDateFormat(data.start) : null;
            const formattedEnd = data.end ? fullDateFormat(data.end) : null;

            const fieldsToCheck = [
                data.id.toString(),
                data.title.toLowerCase(),
                formattedStart || "",
                formattedEnd || "",
                data.detail.toLowerCase(),
                data.vendor.toLowerCase(),
                data.email.toLowerCase(),
                data.phone.toLowerCase(),
                data.warehouse_info.warehouse.toLowerCase(),
                data.category.toLowerCase()
            ];

            return fieldsToCheck.some((field) => field.includes(lowerCaseSearch));
        });
    }, [searchVal, searchKey, fullDateFormat]);

    const changeSearchParams = (value: string) => {
        setSearchKey(value);
        setCurrentPage(1);
    };

    const columns = [
        {
            title: 'S.N',
            width: 80,
            align: "center",
            dataIndex: 'id',
            sorter: (a: Product, b: Product) => a.id - b.id,
            render: (text: number) => (
                <Text type='secondary'>#<Text>{text}</Text></Text>
            )
        },
        {
            title: 'Product',
            // width: 250,
            align: "left",
            dataIndex: 'title',
            render: (name: string, record: Product) => (
                <div className='mx-auto w-full flex justify-between items-center gap-3'>
                    {record.image_url ? (
                        <div className='w-14 flex-shrink-0'>
                            <Image
                                src={record.image_url}
                                alt='Product'
                                className='w-full aspect-square rounded object-cover'
                                preview={{ mask: <EyeOutlined /> }}
                            />
                        </div>
                    ) : null}
                    <div className='flex-grow flex flex-col gap-0.5'>
                        <Text strong>{name}</Text>
                        <Text type="secondary">{record.email}</Text>
                    </div>
                </div>
            )
        },
        {
            title: "Vendor",
            width: 200,
            align: "center",
            render: (record: Product) => (
                <div className='cell-center'>
                    <div className='flex flex-col items-center'>
                        <Text strong>{record.vendor}</Text>
                        <Text type="secondary">{record.phone}</Text>
                    </div>
                </div>
            )
        },
        {
            title: 'Availability',
            width: 220,
            align: "center",
            render: (record: Product) => (
                <div className='ml-4 w-full grid grid-cols-[max-content_1fr] gap-x-2 gap-y-1'>
                    <Text className='ml-auto' type="secondary">From:</Text>
                    {record.start ? <Text className='mr-auto'>{fullDateFormat(record.start)}</Text> : <Text className='mr-auto' type='secondary'>N/A</Text>}
                    <Text className='ml-auto' type="secondary">To:</Text>
                    {record.end ? <Text className='mr-auto'>{fullDateFormat(record.end)}</Text> : <Text className='mr-auto' type='secondary'>N/A</Text>}
                </div>
            )
        },
        {
            title: 'Inventory & Sales',
            width: 150,
            align: 'center',
            render: (record: Product) => {
                const isOrdersExceed = record.orders > record.stock;

                return (
                    <div className={`ml-1 w-fit grid grid-cols-[max-content_1fr] gap-x-2 gap-y-1`}>
                        <Text className='ml-auto' type="secondary">Stock:</Text>
                        <Text className='mr-auto'>{record.stock}</Text>

                        <Text className='ml-auto' type="secondary">Orders:</Text>
                        <div className="mr-auto flex items-center gap-1">
                            <Text type={isOrdersExceed ? "danger" : undefined}>
                                {record.orders}
                            </Text>
                            {isOrdersExceed && (
                                <Tooltip title="Orders exceed stock">
                                    <WarningOutlined style={{ color: '#FAAD14' }} />
                                </Tooltip>
                            )}
                        </div>
                    </div>
                );
            }
        },
        {
            title: "Category",
            width: 150,
            align: "center",
            dataIndex: ['cat_info', 'title'],
            render: (category: string) => (<Text>{category}</Text>)
        },
        Table.EXPAND_COLUMN,
        {
            title: 'Description',
            width: 250,
            align: "center",
            dataIndex: 'detail',
            render: (detail: string) => (
                <div className='cell-center'>
                    <div className='text-center w-full line-clamp-3' dangerouslySetInnerHTML={{ __html: detail }} />
                </div>
            ),
        },
        {
            title: 'Store',
            width: 200,
            align: "center",
            dataIndex: ['warehouse_info', 'warehouse'],
            render: (store: string) => (
                store ? (
                    <div className='cell-center'>
                        <Space>
                            <div>{store}</div>
                            <Tooltip title={"View Detail"}>
                                <FcInfo
                                    size={20}
                                    className='cursor-pointer duration-300'
                                />
                            </Tooltip>
                        </Space>
                    </div>
                ) : (
                    noData()
                )
            )
        },
        {
            title: 'Status',
            width: 120,
            align: "center",
            dataIndex: 'status',
            render: (status: boolean) =>
                <div className='cell-center'>
                    {status ? (
                        <Tag color="green">Active</Tag>
                    ) : (
                        <Tag color="red">Inactive</Tag>
                    )}
                </div>
        },
        {
            title: 'Featured',
            width: 120,
            align: "center",
            dataIndex: 'is_featured',
            render: (featured: boolean) =>
                <div className='cell-center'>
                    {featured ? (
                        <Tag color="green">YES</Tag>
                    ) : (
                        <Tag color="orange">NO</Tag>
                    )}
                </div>
        },
        {
            title: 'Best Seller',
            width: 120,
            align: "center",
            dataIndex: 'is_popular',
            render: (popular: boolean) =>
                <div className='cell-center'>
                    {popular ? (
                        <Tag color="green">YES</Tag>
                    ) : (
                        <Tag color="orange">NO</Tag>
                    )}
                </div>
        },
        {
            title: 'Rating',
            width: 100,
            align: "center",
            dataIndex: 'rating',
            render: (rating: number) =>
                <div className='cell-center'>
                    <Tag color={rating >= 4 ? "green" : "orange"}>{rating} ★</Tag>
                </div>
        },
        {
            title: 'Action',
            // fixed: 'right',
            width: 150,
            align: 'center',
            render: (record: Product) => {
                switch (record.productState) {
                    case 'active':
                        return (
                            <div className='cell-center'>
                                <Space size="small">
                                    <Tooltip title="Edit">
                                        <ButtonElm style={{ padding: '0 5px' }} type="text">
                                            <CiEdit size={20} className='text-blue-600' />
                                        </ButtonElm>
                                    </Tooltip>
                                    <Tooltip title="Delete">
                                        <Popconfirm
                                            title="Delete Product"
                                            description="Are you sure you want to delete this product?"
                                        >
                                            <ButtonElm style={{ padding: '0 5px' }} type="text">
                                                <MdDeleteOutline size={20} className='text-red-500' />
                                            </ButtonElm>
                                        </Popconfirm>
                                    </Tooltip>
                                    <Tooltip title="Deactivate">
                                        <Popconfirm
                                            title="Deactivate Product"
                                            description="Are you sure you want to deactivate this product?"
                                        >
                                            <ButtonElm style={{ padding: '0 5px' }} type="text">
                                                <MdPowerSettingsNew size={20} className='text-red-500' />
                                            </ButtonElm>
                                        </Popconfirm>
                                    </Tooltip>
                                </Space>
                            </div>
                        );
                    case 'inactive':
                        return (
                            <div className='cell-center'>
                                <Space size="small">
                                    <Tooltip title="Activate">
                                        <ButtonElm style={{ padding: '0 5px' }} type="text">
                                            <Popconfirm
                                                title="Activate Product"
                                                description="Are you sure you want to activate this product?"
                                            >
                                                <MdPowerSettingsNew size={20} className='text-green-500' />
                                            </Popconfirm>
                                        </ButtonElm>
                                    </Tooltip>
                                    <Tooltip title="Delete">
                                        <Popconfirm
                                            title="Delete Product"
                                            description="Are you sure you want to delete this product?"
                                        >
                                            <ButtonElm style={{ padding: '0 5px' }} type="text">
                                                <MdDeleteOutline size={20} className='cursor-pointer text-red-500' />
                                            </ButtonElm>
                                        </Popconfirm>
                                    </Tooltip>
                                </Space>
                            </div>
                        );
                    case 'discontinued':
                    default:
                        return <Text type="secondary">No Actions</Text>;
                }
            }
        }
    ];

    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchVal(e.target.value);
    };

    return (
        <>
            <div
                style={{
                    background: colorBgContainer,
                    boxShadow: boxShadow,
                    borderRadius: borderRadiusLG,
                }}
                className="flex-grow"
            >
                <div className="flex justify-between flex-wrap items-center gap-3 p-6">
                    <Title level={4} className="text-left" style={{ color: colorText }}>
                        Table
                    </Title>
                    <Space className="flex-wrap">
                        <Space>
                            <Text strong>Filter By:</Text>
                            <Select
                                className="w-32"
                                placeholder="Select..."
                                onChange={changeSearchParams}
                                value={searchKey}
                                options={searchByOptions}
                            />
                        </Space>
                        <Search
                            placeholder="Search products"
                            onChange={handleSearch}
                            onSearch={(val) => setSearchVal(val)}
                            className="w-full md:w-72"
                            allowClear
                        />
                    </Space>
                </div>
                <div>
                    <CustomTable
                        columns={columns}
                        loading={false}
                        dataSource={displayData}
                        scroll={{ x: columns.length * 160, y: "80vh" }}
                        expandable={{
                            columnWidth: 30,
                            expandedRowRender: (record: Product) => (
                                <div className="cell-center">
                                    <div className="text-center w-full" dangerouslySetInnerHTML={{ __html: record.detail }} />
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
            </div>

            {/* <TestComp /> */}
        </>
    );
};

export default TablesPg;




// const TestComp = () => {
//     const {
//         token
//     } = theme.useToken();

//     const colorEntries = Object.entries(token).filter(([key]) => key.startsWith("color"));

//     const isTextColor = (key: string) =>
//         key.toLowerCase().includes("text") ||
//         key.toLowerCase().includes("icon") ||
//         key.toLowerCase().includes("link");

//     return (
//         <div className="grid grid-cols-[repeat(auto-fill,minmax(170px,1fr))] gap-4 py-6">
//             {colorEntries.map(([key, value]) => {
//                 const style = isTextColor(key)
//                     ? {
//                         display: "none",
//                         backgroundColor: "#00ff00",
//                         color: value,
//                     }
//                     : {
//                         backgroundColor: value,
//                         color: "#000",
//                     };

//                 return (
//                     <div
//                         key={key}
//                         className="rounded-2xl p-4 shadow flex flex-col gap-2 items-start"
//                         style={style}
//                     >
//                         <div className="text-xs font-bold break-words">{key}</div>
//                         <div className="text-sm">{value}</div>
//                     </div>
//                 );
//             })}
//         </div>
//     );
// };