import { useCallback, useMemo, useState } from 'react';
import { Image, Input, Layout, Popconfirm, Select, Space, Table, Tag, theme, Tooltip, Typography } from 'antd';
import { EyeOutlined, WarningOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import CustomTable from '../../components/Table/CustomTable';
import { noData } from '../../utils/helpers';
import { FcInfo } from 'react-icons/fc';
import { ButtonElm } from '../../components/Button/ButtonElm';
import { CiEdit } from 'react-icons/ci';
import { MdDeleteOutline } from 'react-icons/md';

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
    productState: 'active' | 'inactive' | 'out_of_stock' | 'discontinued';
}

const testfakeProducts: Product[] = Array.from({ length: 70 }, (_, index) => {

    function randomFromArray<T>(array: T[]): T {
        return array[Math.floor(Math.random() * array.length)]
    }

    const productName = `${randomFromArray(productAdjectives)} ${randomFromArray(productNouns)}`;
    const vendorName = randomFromArray(vendorNames);
    const categoryName = randomFromArray(categoryNames);

    const stock = Math.floor(Math.random() * 10000);
    const rating = Number((Math.random() * 5).toFixed(1));
    const orders = Math.floor(Math.random() * 10000);

    let productState: 'active' | 'inactive' | 'out_of_stock' | 'discontinued';
    if (index % 5 === 0) productState = 'discontinued';
    else if (index % 4 === 0) productState = 'out_of_stock';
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


const fakeProducts: Product[] = [
    {
        "id": 69420,
        "title": "Sleek Apparel",
        "image_url": "https://picsum.photos/150?random=1",
        "vendor": "Blue Yellow Pink",
        "phone": "9823889135",
        "email": "contact@blueyellowpink.com",
        "start": "2025-04-17T05:24:12.521Z",
        "end": "2025-04-17T05:24:12.522Z",
        "category": "Fashion",
        "detail": "Detailed description for Sleek Apparel. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": true,
        "is_featured": true,
        "is_popular": true,
        "cat_info": {
            "title": "Fashion"
        },
        "warehouse_info": {
            "warehouse": "Store 1"
        },
        "stock": 8853,
        "rating": 4.9,
        "orders": 5747,
        "productState": "discontinued"
    },
    {
        "id": 69421,
        "title": "Vintage Tool",
        "image_url": "https://picsum.photos/150?random=2",
        "vendor": "Babaji Suppliers",
        "phone": "9857640968",
        "email": "contact@babajisuppliers.com",
        "start": "2025-04-16T05:24:12.522Z",
        "end": null,
        "category": "Fashion",
        "detail": "Detailed description for Vintage Tool. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": false,
        "is_featured": false,
        "is_popular": false,
        "cat_info": {
            "title": "Fashion"
        },
        "warehouse_info": {
            "warehouse": "Store 2"
        },
        "stock": 7358,
        "rating": 1,
        "orders": 6744,
        "productState": "active"
    },
    {
        "id": 69422,
        "title": "Modern Device",
        "image_url": "https://picsum.photos/150?random=3",
        "vendor": "Beta Tea",
        "phone": "9898907912",
        "email": "contact@betatea.com",
        "start": "2025-04-15T05:24:12.522Z",
        "end": null,
        "category": "Home & Garden",
        "detail": "Detailed description for Modern Device. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": true,
        "is_featured": false,
        "is_popular": false,
        "cat_info": {
            "title": "Home & Garden"
        },
        "warehouse_info": {
            "warehouse": "Store 3"
        },
        "stock": 8785,
        "rating": 0.6,
        "orders": 9193,
        "productState": "active"
    },
    {
        "id": 69423,
        "title": "Heisenberg's Gadget",
        "image_url": "https://picsum.photos/150?random=4",
        "vendor": "Beta Tea",
        "phone": "9819311349",
        "email": "contact@betatea.com",
        "start": "2025-04-14T05:24:12.522Z",
        "end": null,
        "category": "Fashion",
        "detail": "Detailed description for Heisenberg's Gadget. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": false,
        "is_featured": true,
        "is_popular": false,
        "cat_info": {
            "title": "Fashion"
        },
        "warehouse_info": {
            "warehouse": "Store 1"
        },
        "stock": 9406,
        "rating": 3.9,
        "orders": 4307,
        "productState": "inactive"
    },
    {
        "id": 69424,
        "title": "Vintage Device",
        "image_url": "https://picsum.photos/150?random=5",
        "vendor": "Coffee Traders",
        "phone": "9851067175",
        "email": "contact@coffeetraders.com",
        "start": "2025-04-13T05:24:12.522Z",
        "end": null,
        "category": "Toys",
        "detail": "Detailed description for Vintage Device. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": true,
        "is_featured": false,
        "is_popular": true,
        "cat_info": {
            "title": "Toys"
        },
        "warehouse_info": {
            "warehouse": "Store 2"
        },
        "stock": 1535,
        "rating": 0.5,
        "orders": 2848,
        "productState": "out_of_stock"
    },
    {
        "id": 69425,
        "title": "Smart Accessory",
        "image_url": "https://picsum.photos/150?random=6",
        "vendor": "Gustavo Distributors",
        "phone": "9865917536",
        "email": "contact@gustavodistributors.com",
        "start": "2025-04-12T05:24:12.522Z",
        "end": null,
        "category": "Electronics",
        "detail": "Detailed description for Smart Accessory. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": false,
        "is_featured": false,
        "is_popular": false,
        "cat_info": {
            "title": "Electronics"
        },
        "warehouse_info": {
            "warehouse": "Store 3"
        },
        "stock": 8991,
        "rating": 2.3,
        "orders": 7660,
        "productState": "discontinued"
    },
    {
        "id": 69426,
        "title": "GoPro HERO6 4K Action Camera - Black Widget",
        "image_url": "https://picsum.photos/150?random=7",
        "vendor": "Blue Yellow Pink",
        "phone": "9887790893",
        "email": "contact@blueyellowpink.com",
        "start": "2025-04-11T05:24:12.522Z",
        "end": null,
        "category": "Sports",
        "detail": "Detailed description for GoPro HERO6 4K Action Camera - Black Widget. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": true,
        "is_featured": true,
        "is_popular": false,
        "cat_info": {
            "title": "Sports"
        },
        "warehouse_info": {
            "warehouse": "Store 1"
        },
        "stock": 3837,
        "rating": 1.4,
        "orders": 3602,
        "productState": "inactive"
    },
    {
        "id": 69427,
        "title": "Vintage Apparel",
        "image_url": "https://picsum.photos/150?random=8",
        "vendor": "Coffee Traders",
        "phone": "9854208153",
        "email": "contact@coffeetraders.com",
        "start": "2025-04-10T05:24:12.522Z",
        "end": "2025-04-24T05:24:12.522Z",
        "category": "Toys",
        "detail": "Detailed description for Vintage Apparel. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": false,
        "is_featured": false,
        "is_popular": false,
        "cat_info": {
            "title": "Toys"
        },
        "warehouse_info": {
            "warehouse": "Store 2"
        },
        "stock": 7586,
        "rating": 1.8,
        "orders": 6745,
        "productState": "active"
    },
    {
        "id": 69428,
        "title": "Modern Tool",
        "image_url": "https://picsum.photos/150?random=9",
        "vendor": "Beta Tea",
        "phone": "9878664885",
        "email": "contact@betatea.com",
        "start": "2025-04-09T05:24:12.522Z",
        "end": null,
        "category": "Sports",
        "detail": "Detailed description for Modern Tool. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": true,
        "is_featured": false,
        "is_popular": true,
        "cat_info": {
            "title": "Sports"
        },
        "warehouse_info": {
            "warehouse": "Store 3"
        },
        "stock": 3255,
        "rating": 2.1,
        "orders": 6098,
        "productState": "out_of_stock"
    },
    {
        "id": 69429,
        "title": "Sleek Tool",
        "image_url": "https://picsum.photos/150?random=10",
        "vendor": "Babaji Suppliers",
        "phone": "9895357275",
        "email": "contact@babajisuppliers.com",
        "start": "2025-04-08T05:24:12.522Z",
        "end": null,
        "category": "Toys",
        "detail": "Detailed description for Sleek Tool. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": false,
        "is_featured": true,
        "is_popular": false,
        "cat_info": {
            "title": "Toys"
        },
        "warehouse_info": {
            "warehouse": "Store 1"
        },
        "stock": 5368,
        "rating": 2,
        "orders": 1819,
        "productState": "inactive"
    },
    {
        "id": 69430,
        "title": "Vintage Gadget",
        "image_url": "https://picsum.photos/150?random=11",
        "vendor": "Beta Tea",
        "phone": "9825081755",
        "email": "contact@betatea.com",
        "start": "2025-04-07T05:24:12.522Z",
        "end": null,
        "category": "Home & Garden",
        "detail": "Detailed description for Vintage Gadget. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": true,
        "is_featured": false,
        "is_popular": false,
        "cat_info": {
            "title": "Home & Garden"
        },
        "warehouse_info": {
            "warehouse": "Store 2"
        },
        "stock": 3306,
        "rating": 4,
        "orders": 6027,
        "productState": "discontinued"
    },
    {
        "id": 69431,
        "title": "Heisenberg's Tool",
        "image_url": "https://picsum.photos/150?random=12",
        "vendor": "Coffee Traders",
        "phone": "9872766220",
        "email": "contact@coffeetraders.com",
        "start": "2025-04-06T05:24:12.523Z",
        "end": null,
        "category": "Fashion",
        "detail": "Detailed description for Heisenberg's Tool. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": false,
        "is_featured": false,
        "is_popular": false,
        "cat_info": {
            "title": "Fashion"
        },
        "warehouse_info": {
            "warehouse": "Store 3"
        },
        "stock": 5704,
        "rating": 1.1,
        "orders": 2926,
        "productState": "active"
    },
    {
        "id": 69432,
        "title": "Sleek Apparel",
        "image_url": "https://picsum.photos/150?random=13",
        "vendor": "Babaji Suppliers",
        "phone": "9898385072",
        "email": "contact@babajisuppliers.com",
        "start": "2025-04-05T05:24:12.523Z",
        "end": null,
        "category": "Toys",
        "detail": "Detailed description for Sleek Apparel. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": true,
        "is_featured": true,
        "is_popular": true,
        "cat_info": {
            "title": "Toys"
        },
        "warehouse_info": {
            "warehouse": "Store 1"
        },
        "stock": 3938,
        "rating": 2.1,
        "orders": 3105,
        "productState": "out_of_stock"
    },
    {
        "id": 69433,
        "title": "GoPro HERO6 4K Action Camera - Black Gadget",
        "image_url": "https://picsum.photos/150?random=14",
        "vendor": "Gustavo Distributors",
        "phone": "9823412845",
        "email": "contact@gustavodistributors.com",
        "start": "2025-04-04T05:24:12.523Z",
        "end": null,
        "category": "Toys",
        "detail": "Detailed description for GoPro HERO6 4K Action Camera - Black Gadget. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": false,
        "is_featured": false,
        "is_popular": false,
        "cat_info": {
            "title": "Toys"
        },
        "warehouse_info": {
            "warehouse": "Store 2"
        },
        "stock": 966,
        "rating": 1.7,
        "orders": 7273,
        "productState": "active"
    },
    {
        "id": 69434,
        "title": "Modern Gadget",
        "image_url": "https://picsum.photos/150?random=15",
        "vendor": "Coffee Traders",
        "phone": "9837288165",
        "email": "contact@coffeetraders.com",
        "start": "2025-04-03T05:24:12.523Z",
        "end": "2025-05-01T05:24:12.523Z",
        "category": "Electronics",
        "detail": "Detailed description for Modern Gadget. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": true,
        "is_featured": false,
        "is_popular": false,
        "cat_info": {
            "title": "Electronics"
        },
        "warehouse_info": {
            "warehouse": "Store 3"
        },
        "stock": 5983,
        "rating": 4.3,
        "orders": 3356,
        "productState": "active"
    },
    {
        "id": 69435,
        "title": "Modern Blue Crystals",
        "image_url": "https://picsum.photos/150?random=16",
        "vendor": "Beta Tea",
        "phone": "9823975624",
        "email": "contact@betatea.com",
        "start": "2025-04-02T05:24:12.523Z",
        "end": null,
        "category": "Toys",
        "detail": "Detailed description for Modern Blue Crystals. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": false,
        "is_featured": true,
        "is_popular": false,
        "cat_info": {
            "title": "Toys"
        },
        "warehouse_info": {
            "warehouse": "Store 1"
        },
        "stock": 9351,
        "rating": 3.7,
        "orders": 2446,
        "productState": "discontinued"
    },
    {
        "id": 69436,
        "title": "Heisenberg's Apparel",
        "image_url": "https://picsum.photos/150?random=17",
        "vendor": "Gustavo Distributors",
        "phone": "9856279322",
        "email": "contact@gustavodistributors.com",
        "start": "2025-04-01T05:24:12.523Z",
        "end": null,
        "category": "Home & Garden",
        "detail": "Detailed description for Heisenberg's Apparel. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": true,
        "is_featured": false,
        "is_popular": true,
        "cat_info": {
            "title": "Home & Garden"
        },
        "warehouse_info": {
            "warehouse": "Store 2"
        },
        "stock": 8776,
        "rating": 3.7,
        "orders": 7439,
        "productState": "out_of_stock"
    },
    {
        "id": 69437,
        "title": "Smart Tool",
        "image_url": "https://picsum.photos/150?random=18",
        "vendor": "Coffee Traders",
        "phone": "9835112394",
        "email": "contact@coffeetraders.com",
        "start": "2025-03-31T05:24:12.523Z",
        "end": null,
        "category": "Home & Garden",
        "detail": "Detailed description for Smart Tool. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": false,
        "is_featured": false,
        "is_popular": false,
        "cat_info": {
            "title": "Home & Garden"
        },
        "warehouse_info": {
            "warehouse": "Store 3"
        },
        "stock": 4689,
        "rating": 0.4,
        "orders": 6126,
        "productState": "active"
    },
    {
        "id": 69438,
        "title": "Innovative Widget",
        "image_url": "https://picsum.photos/150?random=19",
        "vendor": "Babaji Suppliers",
        "phone": "9896392876",
        "email": "contact@babajisuppliers.com",
        "start": "2025-03-30T05:24:12.523Z",
        "end": null,
        "category": "Toys",
        "detail": "Detailed description for Innovative Widget. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": true,
        "is_featured": true,
        "is_popular": false,
        "cat_info": {
            "title": "Toys"
        },
        "warehouse_info": {
            "warehouse": "Store 1"
        },
        "stock": 8203,
        "rating": 0.2,
        "orders": 2573,
        "productState": "inactive"
    },
    {
        "id": 69439,
        "title": "GoPro HERO6 4K Action Camera - Black Widget",
        "image_url": "https://picsum.photos/150?random=20",
        "vendor": "Gustavo Distributors",
        "phone": "9889018581",
        "email": "contact@gustavodistributors.com",
        "start": "2025-03-29T05:24:12.523Z",
        "end": null,
        "category": "Fashion",
        "detail": "Detailed description for GoPro HERO6 4K Action Camera - Black Widget. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": false,
        "is_featured": false,
        "is_popular": false,
        "cat_info": {
            "title": "Fashion"
        },
        "warehouse_info": {
            "warehouse": "Store 2"
        },
        "stock": 7223,
        "rating": 0,
        "orders": 2786,
        "productState": "active"
    },
    {
        "id": 69440,
        "title": "GoPro HERO6 4K Action Camera - Black Apparel",
        "image_url": "https://picsum.photos/150?random=21",
        "vendor": "Coffee Traders",
        "phone": "9854722430",
        "email": "contact@coffeetraders.com",
        "start": "2025-03-28T05:24:12.523Z",
        "end": null,
        "category": "Sports",
        "detail": "Detailed description for GoPro HERO6 4K Action Camera - Black Apparel. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": true,
        "is_featured": false,
        "is_popular": true,
        "cat_info": {
            "title": "Sports"
        },
        "warehouse_info": {
            "warehouse": "Store 3"
        },
        "stock": 4357,
        "rating": 2.1,
        "orders": 7097,
        "productState": "discontinued"
    },
    {
        "id": 69441,
        "title": "Sleek Accessory",
        "image_url": "https://picsum.photos/150?random=22",
        "vendor": "Babaji Suppliers",
        "phone": "9822135409",
        "email": "contact@babajisuppliers.com",
        "start": "2025-03-27T05:24:12.523Z",
        "end": "2025-05-08T05:24:12.523Z",
        "category": "Sports",
        "detail": "Detailed description for Sleek Accessory. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": false,
        "is_featured": true,
        "is_popular": false,
        "cat_info": {
            "title": "Sports"
        },
        "warehouse_info": {
            "warehouse": "Store 1"
        },
        "stock": 695,
        "rating": 4.1,
        "orders": 8746,
        "productState": "inactive"
    },
    {
        "id": 69442,
        "title": "GoPro HERO6 4K Action Camera - Black Gadget",
        "image_url": "https://picsum.photos/150?random=23",
        "vendor": "Blue Yellow Pink",
        "phone": "9813864692",
        "email": "contact@blueyellowpink.com",
        "start": "2025-03-26T05:24:12.523Z",
        "end": null,
        "category": "Fashion",
        "detail": "Detailed description for GoPro HERO6 4K Action Camera - Black Gadget. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": true,
        "is_featured": false,
        "is_popular": false,
        "cat_info": {
            "title": "Fashion"
        },
        "warehouse_info": {
            "warehouse": "Store 2"
        },
        "stock": 6367,
        "rating": 1.4,
        "orders": 2404,
        "productState": "active"
    },
    {
        "id": 69443,
        "title": "Sleek Gadget",
        "image_url": "https://picsum.photos/150?random=24",
        "vendor": "Coffee Traders",
        "phone": "9849353772",
        "email": "contact@coffeetraders.com",
        "start": "2025-03-25T05:24:12.523Z",
        "end": null,
        "category": "Home & Garden",
        "detail": "Detailed description for Sleek Gadget. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": false,
        "is_featured": false,
        "is_popular": false,
        "cat_info": {
            "title": "Home & Garden"
        },
        "warehouse_info": {
            "warehouse": "Store 3"
        },
        "stock": 4896,
        "rating": 3.8,
        "orders": 8434,
        "productState": "active"
    },
    {
        "id": 69444,
        "title": "Sleek Widget",
        "image_url": "https://picsum.photos/150?random=25",
        "vendor": "Coffee Traders",
        "phone": "9877207153",
        "email": "contact@coffeetraders.com",
        "start": "2025-03-24T05:24:12.523Z",
        "end": null,
        "category": "Electronics",
        "detail": "Detailed description for Sleek Widget. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": true,
        "is_featured": true,
        "is_popular": true,
        "cat_info": {
            "title": "Electronics"
        },
        "warehouse_info": {
            "warehouse": "Store 1"
        },
        "stock": 2877,
        "rating": 3.4,
        "orders": 6811,
        "productState": "out_of_stock"
    },
    {
        "id": 69445,
        "title": "Modern Accessory",
        "image_url": "https://picsum.photos/150?random=26",
        "vendor": "Babaji Suppliers",
        "phone": "9887827879",
        "email": "contact@babajisuppliers.com",
        "start": "2025-03-23T05:24:12.523Z",
        "end": null,
        "category": "Electronics",
        "detail": "Detailed description for Modern Accessory. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": false,
        "is_featured": false,
        "is_popular": false,
        "cat_info": {
            "title": "Electronics"
        },
        "warehouse_info": {
            "warehouse": "Store 2"
        },
        "stock": 9778,
        "rating": 4.6,
        "orders": 940,
        "productState": "discontinued"
    },
    {
        "id": 69446,
        "title": "GoPro HERO6 4K Action Camera - Black Device",
        "image_url": "https://picsum.photos/150?random=27",
        "vendor": "Blue Yellow Pink",
        "phone": "9813342509",
        "email": "contact@blueyellowpink.com",
        "start": "2025-03-22T05:24:12.523Z",
        "end": null,
        "category": "Home & Garden",
        "detail": "Detailed description for GoPro HERO6 4K Action Camera - Black Device. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": true,
        "is_featured": false,
        "is_popular": false,
        "cat_info": {
            "title": "Home & Garden"
        },
        "warehouse_info": {
            "warehouse": "Store 3"
        },
        "stock": 1263,
        "rating": 3.2,
        "orders": 8216,
        "productState": "active"
    },
    {
        "id": 69447,
        "title": "Smart Apparel",
        "image_url": "https://picsum.photos/150?random=28",
        "vendor": "Blue Yellow Pink",
        "phone": "9828733618",
        "email": "contact@blueyellowpink.com",
        "start": "2025-03-21T05:24:12.523Z",
        "end": null,
        "category": "Home & Garden",
        "detail": "Detailed description for Smart Apparel. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": false,
        "is_featured": true,
        "is_popular": false,
        "cat_info": {
            "title": "Home & Garden"
        },
        "warehouse_info": {
            "warehouse": "Store 1"
        },
        "stock": 974,
        "rating": 4.9,
        "orders": 497,
        "productState": "inactive"
    },
    {
        "id": 69448,
        "title": "Modern Tool",
        "image_url": "https://picsum.photos/150?random=29",
        "vendor": "Blue Yellow Pink",
        "phone": "9852033768",
        "email": "contact@blueyellowpink.com",
        "start": "2025-03-20T05:24:12.523Z",
        "end": "2025-05-15T05:24:12.523Z",
        "category": "Fashion",
        "detail": "Detailed description for Modern Tool. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": true,
        "is_featured": false,
        "is_popular": true,
        "cat_info": {
            "title": "Fashion"
        },
        "warehouse_info": {
            "warehouse": "Store 2"
        },
        "stock": 680,
        "rating": 3.1,
        "orders": 7547,
        "productState": "out_of_stock"
    },
    {
        "id": 69449,
        "title": "Sleek Tool",
        "image_url": "https://picsum.photos/150?random=30",
        "vendor": "Beta Tea",
        "phone": "9874838002",
        "email": "contact@betatea.com",
        "start": "2025-03-19T05:24:12.523Z",
        "end": null,
        "category": "Electronics",
        "detail": "Detailed description for Sleek Tool. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": false,
        "is_featured": false,
        "is_popular": false,
        "cat_info": {
            "title": "Electronics"
        },
        "warehouse_info": {
            "warehouse": "Store 3"
        },
        "stock": 497,
        "rating": 4,
        "orders": 6315,
        "productState": "active"
    },
    {
        "id": 69450,
        "title": "Vintage Gadget",
        "image_url": "https://picsum.photos/150?random=31",
        "vendor": "Coffee Traders",
        "phone": "9813966643",
        "email": "contact@coffeetraders.com",
        "start": "2025-03-18T05:24:12.523Z",
        "end": null,
        "category": "Sports",
        "detail": "Detailed description for Vintage Gadget. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": true,
        "is_featured": true,
        "is_popular": false,
        "cat_info": {
            "title": "Sports"
        },
        "warehouse_info": {
            "warehouse": "Store 1"
        },
        "stock": 9827,
        "rating": 2.3,
        "orders": 2183,
        "productState": "discontinued"
    },
    {
        "id": 69451,
        "title": "Modern Widget",
        "image_url": "https://picsum.photos/150?random=32",
        "vendor": "Gustavo Distributors",
        "phone": "9896954146",
        "email": "contact@gustavodistributors.com",
        "start": "2025-03-17T05:24:12.523Z",
        "end": null,
        "category": "Toys",
        "detail": "Detailed description for Modern Widget. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": false,
        "is_featured": false,
        "is_popular": false,
        "cat_info": {
            "title": "Toys"
        },
        "warehouse_info": {
            "warehouse": "Store 2"
        },
        "stock": 3738,
        "rating": 1.2,
        "orders": 1672,
        "productState": "active"
    },
    {
        "id": 69452,
        "title": "Modern Gadget",
        "image_url": "https://picsum.photos/150?random=33",
        "vendor": "Babaji Suppliers",
        "phone": "9839913724",
        "email": "contact@babajisuppliers.com",
        "start": "2025-03-16T05:24:12.523Z",
        "end": null,
        "category": "Fashion",
        "detail": "Detailed description for Modern Gadget. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": true,
        "is_featured": false,
        "is_popular": true,
        "cat_info": {
            "title": "Fashion"
        },
        "warehouse_info": {
            "warehouse": "Store 3"
        },
        "stock": 271,
        "rating": 1.4,
        "orders": 1646,
        "productState": "out_of_stock"
    },
    {
        "id": 69453,
        "title": "Vintage Accessory",
        "image_url": "https://picsum.photos/150?random=34",
        "vendor": "Coffee Traders",
        "phone": "9865782093",
        "email": "contact@coffeetraders.com",
        "start": "2025-03-15T05:24:12.523Z",
        "end": null,
        "category": "Home & Garden",
        "detail": "Detailed description for Vintage Accessory. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": false,
        "is_featured": true,
        "is_popular": false,
        "cat_info": {
            "title": "Home & Garden"
        },
        "warehouse_info": {
            "warehouse": "Store 1"
        },
        "stock": 4904,
        "rating": 3.1,
        "orders": 9238,
        "productState": "inactive"
    },
    {
        "id": 69454,
        "title": "GoPro HERO6 4K Action Camera - Black Apparel",
        "image_url": "https://picsum.photos/150?random=35",
        "vendor": "Gustavo Distributors",
        "phone": "9831725863",
        "email": "contact@gustavodistributors.com",
        "start": "2025-03-14T05:24:12.524Z",
        "end": null,
        "category": "Electronics",
        "detail": "Detailed description for GoPro HERO6 4K Action Camera - Black Apparel. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": true,
        "is_featured": false,
        "is_popular": false,
        "cat_info": {
            "title": "Electronics"
        },
        "warehouse_info": {
            "warehouse": "Store 2"
        },
        "stock": 4104,
        "rating": 3.4,
        "orders": 8147,
        "productState": "active"
    },
    {
        "id": 69455,
        "title": "Smart Tool",
        "image_url": "https://picsum.photos/150?random=36",
        "vendor": "Babaji Suppliers",
        "phone": "9880132551",
        "email": "contact@babajisuppliers.com",
        "start": "2025-03-13T05:24:12.524Z",
        "end": "2025-05-22T05:24:12.524Z",
        "category": "Toys",
        "detail": "Detailed description for Smart Tool. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": false,
        "is_featured": false,
        "is_popular": false,
        "cat_info": {
            "title": "Toys"
        },
        "warehouse_info": {
            "warehouse": "Store 3"
        },
        "stock": 5057,
        "rating": 0.6,
        "orders": 3171,
        "productState": "discontinued"
    },
    {
        "id": 69456,
        "title": "Smart Accessory",
        "image_url": "https://picsum.photos/150?random=37",
        "vendor": "Coffee Traders",
        "phone": "9874160887",
        "email": "contact@coffeetraders.com",
        "start": "2025-03-12T05:24:12.524Z",
        "end": null,
        "category": "Electronics",
        "detail": "Detailed description for Smart Accessory. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": true,
        "is_featured": true,
        "is_popular": true,
        "cat_info": {
            "title": "Electronics"
        },
        "warehouse_info": {
            "warehouse": "Store 1"
        },
        "stock": 7303,
        "rating": 4.3,
        "orders": 4526,
        "productState": "out_of_stock"
    },
    {
        "id": 69457,
        "title": "Vintage Device",
        "image_url": "https://picsum.photos/150?random=38",
        "vendor": "Babaji Suppliers",
        "phone": "9823674034",
        "email": "contact@babajisuppliers.com",
        "start": "2025-03-11T05:24:12.524Z",
        "end": null,
        "category": "Electronics",
        "detail": "Detailed description for Vintage Device. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": false,
        "is_featured": false,
        "is_popular": false,
        "cat_info": {
            "title": "Electronics"
        },
        "warehouse_info": {
            "warehouse": "Store 2"
        },
        "stock": 7484,
        "rating": 4.9,
        "orders": 5143,
        "productState": "active"
    },
    {
        "id": 69458,
        "title": "Vintage Blue Crystals",
        "image_url": "https://picsum.photos/150?random=39",
        "vendor": "Babaji Suppliers",
        "phone": "9887461112",
        "email": "contact@babajisuppliers.com",
        "start": "2025-03-10T05:24:12.524Z",
        "end": null,
        "category": "Toys",
        "detail": "Detailed description for Vintage Blue Crystals. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": true,
        "is_featured": false,
        "is_popular": false,
        "cat_info": {
            "title": "Toys"
        },
        "warehouse_info": {
            "warehouse": "Store 3"
        },
        "stock": 9039,
        "rating": 1.8,
        "orders": 6587,
        "productState": "active"
    },
    {
        "id": 69459,
        "title": "Vintage Accessory",
        "image_url": "https://picsum.photos/150?random=40",
        "vendor": "Babaji Suppliers",
        "phone": "9819505394",
        "email": "contact@babajisuppliers.com",
        "start": "2025-03-09T05:24:12.524Z",
        "end": null,
        "category": "Home & Garden",
        "detail": "Detailed description for Vintage Accessory. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": false,
        "is_featured": true,
        "is_popular": false,
        "cat_info": {
            "title": "Home & Garden"
        },
        "warehouse_info": {
            "warehouse": "Store 1"
        },
        "stock": 2521,
        "rating": 3.3,
        "orders": 3611,
        "productState": "inactive"
    },
    {
        "id": 69460,
        "title": "Smart Tool",
        "image_url": "https://picsum.photos/150?random=41",
        "vendor": "Babaji Suppliers",
        "phone": "9892910648",
        "email": "contact@babajisuppliers.com",
        "start": "2025-03-08T05:24:12.524Z",
        "end": null,
        "category": "Electronics",
        "detail": "Detailed description for Smart Tool. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": true,
        "is_featured": false,
        "is_popular": true,
        "cat_info": {
            "title": "Electronics"
        },
        "warehouse_info": {
            "warehouse": "Store 2"
        },
        "stock": 4174,
        "rating": 3.6,
        "orders": 8542,
        "productState": "discontinued"
    },
    {
        "id": 69461,
        "title": "Heisenberg's Tool",
        "image_url": "https://picsum.photos/150?random=42",
        "vendor": "Gustavo Distributors",
        "phone": "9890937970",
        "email": "contact@gustavodistributors.com",
        "start": "2025-03-07T05:24:12.524Z",
        "end": null,
        "category": "Electronics",
        "detail": "Detailed description for Heisenberg's Tool. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": false,
        "is_featured": false,
        "is_popular": false,
        "cat_info": {
            "title": "Electronics"
        },
        "warehouse_info": {
            "warehouse": "Store 3"
        },
        "stock": 390,
        "rating": 1.1,
        "orders": 4635,
        "productState": "active"
    },
    {
        "id": 69462,
        "title": "Smart Tool",
        "image_url": "https://picsum.photos/150?random=43",
        "vendor": "Coffee Traders",
        "phone": "9814921666",
        "email": "contact@coffeetraders.com",
        "start": "2025-03-06T05:24:12.524Z",
        "end": "2025-05-29T05:24:12.524Z",
        "category": "Toys",
        "detail": "Detailed description for Smart Tool. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": true,
        "is_featured": true,
        "is_popular": false,
        "cat_info": {
            "title": "Toys"
        },
        "warehouse_info": {
            "warehouse": "Store 1"
        },
        "stock": 1950,
        "rating": 2.8,
        "orders": 1027,
        "productState": "inactive"
    },
    {
        "id": 69463,
        "title": "Vintage Tool",
        "image_url": "https://picsum.photos/150?random=44",
        "vendor": "Babaji Suppliers",
        "phone": "9844746844",
        "email": "contact@babajisuppliers.com",
        "start": "2025-03-05T05:24:12.524Z",
        "end": null,
        "category": "Toys",
        "detail": "Detailed description for Vintage Tool. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": false,
        "is_featured": false,
        "is_popular": false,
        "cat_info": {
            "title": "Toys"
        },
        "warehouse_info": {
            "warehouse": "Store 2"
        },
        "stock": 8226,
        "rating": 3.1,
        "orders": 3211,
        "productState": "active"
    },
    {
        "id": 69464,
        "title": "Vintage Widget",
        "image_url": "https://picsum.photos/150?random=45",
        "vendor": "Blue Yellow Pink",
        "phone": "9814353563",
        "email": "contact@blueyellowpink.com",
        "start": "2025-03-04T05:24:12.524Z",
        "end": null,
        "category": "Toys",
        "detail": "Detailed description for Vintage Widget. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": true,
        "is_featured": false,
        "is_popular": true,
        "cat_info": {
            "title": "Toys"
        },
        "warehouse_info": {
            "warehouse": "Store 3"
        },
        "stock": 3067,
        "rating": 4.7,
        "orders": 4907,
        "productState": "out_of_stock"
    },
    {
        "id": 69465,
        "title": "GoPro HERO6 4K Action Camera - Black Device",
        "image_url": "https://picsum.photos/150?random=46",
        "vendor": "Beta Tea",
        "phone": "9825874585",
        "email": "contact@betatea.com",
        "start": "2025-03-03T05:24:12.524Z",
        "end": null,
        "category": "Sports",
        "detail": "Detailed description for GoPro HERO6 4K Action Camera - Black Device. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": false,
        "is_featured": true,
        "is_popular": false,
        "cat_info": {
            "title": "Sports"
        },
        "warehouse_info": {
            "warehouse": "Store 1"
        },
        "stock": 9679,
        "rating": 3.6,
        "orders": 623,
        "productState": "discontinued"
    },
    {
        "id": 69466,
        "title": "Innovative Widget",
        "image_url": "https://picsum.photos/150?random=47",
        "vendor": "Beta Tea",
        "phone": "9831239156",
        "email": "contact@betatea.com",
        "start": "2025-03-02T05:24:12.524Z",
        "end": null,
        "category": "Fashion",
        "detail": "Detailed description for Innovative Widget. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": true,
        "is_featured": false,
        "is_popular": false,
        "cat_info": {
            "title": "Fashion"
        },
        "warehouse_info": {
            "warehouse": "Store 2"
        },
        "stock": 779,
        "rating": 4.1,
        "orders": 1114,
        "productState": "active"
    },
    {
        "id": 69467,
        "title": "Smart Blue Crystals",
        "image_url": "https://picsum.photos/150?random=48",
        "vendor": "Coffee Traders",
        "phone": "9845048089",
        "email": "contact@coffeetraders.com",
        "start": "2025-03-01T05:24:12.524Z",
        "end": null,
        "category": "Electronics",
        "detail": "Detailed description for Smart Blue Crystals. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": false,
        "is_featured": false,
        "is_popular": false,
        "cat_info": {
            "title": "Electronics"
        },
        "warehouse_info": {
            "warehouse": "Store 3"
        },
        "stock": 2544,
        "rating": 1.1,
        "orders": 8901,
        "productState": "active"
    },
    {
        "id": 69468,
        "title": "Innovative Gadget",
        "image_url": "https://picsum.photos/150?random=49",
        "vendor": "Babaji Suppliers",
        "phone": "9852477519",
        "email": "contact@babajisuppliers.com",
        "start": "2025-02-28T05:24:12.524Z",
        "end": null,
        "category": "Sports",
        "detail": "Detailed description for Innovative Gadget. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": true,
        "is_featured": true,
        "is_popular": true,
        "cat_info": {
            "title": "Sports"
        },
        "warehouse_info": {
            "warehouse": "Store 1"
        },
        "stock": 8086,
        "rating": 4.7,
        "orders": 2991,
        "productState": "out_of_stock"
    },
    {
        "id": 69469,
        "title": "Heisenberg's Apparel",
        "image_url": "https://picsum.photos/150?random=50",
        "vendor": "Coffee Traders",
        "phone": "9877930189",
        "email": "contact@coffeetraders.com",
        "start": "2025-02-27T05:24:12.524Z",
        "end": "2025-06-05T05:24:12.524Z",
        "category": "Sports",
        "detail": "Detailed description for Heisenberg's Apparel. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": false,
        "is_featured": false,
        "is_popular": false,
        "cat_info": {
            "title": "Sports"
        },
        "warehouse_info": {
            "warehouse": "Store 2"
        },
        "stock": 8370,
        "rating": 1.7,
        "orders": 1129,
        "productState": "active"
    },
    {
        "id": 69470,
        "title": "Vintage Tool",
        "image_url": "https://picsum.photos/150?random=51",
        "vendor": "Babaji Suppliers",
        "phone": "9868776314",
        "email": "contact@babajisuppliers.com",
        "start": "2025-02-26T05:24:12.524Z",
        "end": null,
        "category": "Home & Garden",
        "detail": "Detailed description for Vintage Tool. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": true,
        "is_featured": false,
        "is_popular": false,
        "cat_info": {
            "title": "Home & Garden"
        },
        "warehouse_info": {
            "warehouse": "Store 3"
        },
        "stock": 5984,
        "rating": 1.6,
        "orders": 4821,
        "productState": "discontinued"
    },
    {
        "id": 69471,
        "title": "Vintage Widget",
        "image_url": "https://picsum.photos/150?random=52",
        "vendor": "Babaji Suppliers",
        "phone": "9862469079",
        "email": "contact@babajisuppliers.com",
        "start": "2025-02-25T05:24:12.524Z",
        "end": null,
        "category": "Fashion",
        "detail": "Detailed description for Vintage Widget. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": false,
        "is_featured": true,
        "is_popular": false,
        "cat_info": {
            "title": "Fashion"
        },
        "warehouse_info": {
            "warehouse": "Store 1"
        },
        "stock": 8502,
        "rating": 4.2,
        "orders": 9021,
        "productState": "inactive"
    },
    {
        "id": 69472,
        "title": "Modern Device",
        "image_url": "https://picsum.photos/150?random=53",
        "vendor": "Blue Yellow Pink",
        "phone": "9875209349",
        "email": "contact@blueyellowpink.com",
        "start": "2025-02-24T05:24:12.525Z",
        "end": null,
        "category": "Home & Garden",
        "detail": "Detailed description for Modern Device. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": true,
        "is_featured": false,
        "is_popular": true,
        "cat_info": {
            "title": "Home & Garden"
        },
        "warehouse_info": {
            "warehouse": "Store 2"
        },
        "stock": 8590,
        "rating": 1,
        "orders": 4259,
        "productState": "out_of_stock"
    },
    {
        "id": 69473,
        "title": "Innovative Tool",
        "image_url": "https://picsum.photos/150?random=54",
        "vendor": "Coffee Traders",
        "phone": "9850917776",
        "email": "contact@coffeetraders.com",
        "start": "2025-02-23T05:24:12.525Z",
        "end": null,
        "category": "Sports",
        "detail": "Detailed description for Innovative Tool. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": false,
        "is_featured": false,
        "is_popular": false,
        "cat_info": {
            "title": "Sports"
        },
        "warehouse_info": {
            "warehouse": "Store 3"
        },
        "stock": 5616,
        "rating": 4,
        "orders": 5047,
        "productState": "active"
    },
    {
        "id": 69474,
        "title": "Vintage Device",
        "image_url": "https://picsum.photos/150?random=55",
        "vendor": "Babaji Suppliers",
        "phone": "9871534932",
        "email": "contact@babajisuppliers.com",
        "start": "2025-02-22T05:24:12.525Z",
        "end": null,
        "category": "Electronics",
        "detail": "Detailed description for Vintage Device. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": true,
        "is_featured": true,
        "is_popular": false,
        "cat_info": {
            "title": "Electronics"
        },
        "warehouse_info": {
            "warehouse": "Store 1"
        },
        "stock": 2422,
        "rating": 2.6,
        "orders": 6393,
        "productState": "inactive"
    },
    {
        "id": 69475,
        "title": "Innovative Blue Crystals",
        "image_url": "https://picsum.photos/150?random=56",
        "vendor": "Gustavo Distributors",
        "phone": "9897318733",
        "email": "contact@gustavodistributors.com",
        "start": "2025-02-21T05:24:12.525Z",
        "end": null,
        "category": "Toys",
        "detail": "Detailed description for Innovative Blue Crystals. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": false,
        "is_featured": false,
        "is_popular": false,
        "cat_info": {
            "title": "Toys"
        },
        "warehouse_info": {
            "warehouse": "Store 2"
        },
        "stock": 7569,
        "rating": 1.2,
        "orders": 1505,
        "productState": "discontinued"
    },
    {
        "id": 69476,
        "title": "Heisenberg's Apparel",
        "image_url": "https://picsum.photos/150?random=57",
        "vendor": "Babaji Suppliers",
        "phone": "9816154560",
        "email": "contact@babajisuppliers.com",
        "start": "2025-02-20T05:24:12.525Z",
        "end": "2025-06-12T05:24:12.525Z",
        "category": "Home & Garden",
        "detail": "Detailed description for Heisenberg's Apparel. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": true,
        "is_featured": false,
        "is_popular": true,
        "cat_info": {
            "title": "Home & Garden"
        },
        "warehouse_info": {
            "warehouse": "Store 3"
        },
        "stock": 9566,
        "rating": 1.1,
        "orders": 5532,
        "productState": "out_of_stock"
    },
    {
        "id": 69477,
        "title": "Modern Gadget",
        "image_url": "https://picsum.photos/150?random=58",
        "vendor": "Coffee Traders",
        "phone": "9827061460",
        "email": "contact@coffeetraders.com",
        "start": "2025-02-19T05:24:12.525Z",
        "end": null,
        "category": "Electronics",
        "detail": "Detailed description for Modern Gadget. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": false,
        "is_featured": true,
        "is_popular": false,
        "cat_info": {
            "title": "Electronics"
        },
        "warehouse_info": {
            "warehouse": "Store 1"
        },
        "stock": 3636,
        "rating": 3.8,
        "orders": 5858,
        "productState": "inactive"
    },
    {
        "id": 69478,
        "title": "Modern Widget",
        "image_url": "https://picsum.photos/150?random=59",
        "vendor": "Gustavo Distributors",
        "phone": "9884911063",
        "email": "contact@gustavodistributors.com",
        "start": "2025-02-18T05:24:12.525Z",
        "end": null,
        "category": "Fashion",
        "detail": "Detailed description for Modern Widget. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": true,
        "is_featured": false,
        "is_popular": false,
        "cat_info": {
            "title": "Fashion"
        },
        "warehouse_info": {
            "warehouse": "Store 2"
        },
        "stock": 5067,
        "rating": 0.3,
        "orders": 9361,
        "productState": "active"
    },
    {
        "id": 69479,
        "title": "Sleek Blue Crystals",
        "image_url": "https://picsum.photos/150?random=60",
        "vendor": "Beta Tea",
        "phone": "9813848828",
        "email": "contact@betatea.com",
        "start": "2025-02-17T05:24:12.525Z",
        "end": null,
        "category": "Home & Garden",
        "detail": "Detailed description for Sleek Blue Crystals. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": false,
        "is_featured": false,
        "is_popular": false,
        "cat_info": {
            "title": "Home & Garden"
        },
        "warehouse_info": {
            "warehouse": "Store 3"
        },
        "stock": 9597,
        "rating": 0.4,
        "orders": 7795,
        "productState": "active"
    },
    {
        "id": 69480,
        "title": "Sleek Blue Crystals",
        "image_url": "https://picsum.photos/150?random=61",
        "vendor": "Blue Yellow Pink",
        "phone": "9853806568",
        "email": "contact@blueyellowpink.com",
        "start": "2025-02-16T05:24:12.525Z",
        "end": null,
        "category": "Electronics",
        "detail": "Detailed description for Sleek Blue Crystals. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": true,
        "is_featured": true,
        "is_popular": true,
        "cat_info": {
            "title": "Electronics"
        },
        "warehouse_info": {
            "warehouse": "Store 1"
        },
        "stock": 3915,
        "rating": 0.1,
        "orders": 3624,
        "productState": "discontinued"
    },
    {
        "id": 69481,
        "title": "GoPro HERO6 4K Action Camera - Black Tool",
        "image_url": "https://picsum.photos/150?random=62",
        "vendor": "Coffee Traders",
        "phone": "9881980896",
        "email": "contact@coffeetraders.com",
        "start": "2025-02-15T05:24:12.525Z",
        "end": null,
        "category": "Sports",
        "detail": "Detailed description for GoPro HERO6 4K Action Camera - Black Tool. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": false,
        "is_featured": false,
        "is_popular": false,
        "cat_info": {
            "title": "Sports"
        },
        "warehouse_info": {
            "warehouse": "Store 2"
        },
        "stock": 4078,
        "rating": 1.1,
        "orders": 1419,
        "productState": "active"
    },
    {
        "id": 69482,
        "title": "Sleek Accessory",
        "image_url": "https://picsum.photos/150?random=63",
        "vendor": "Blue Yellow Pink",
        "phone": "9899403469",
        "email": "contact@blueyellowpink.com",
        "start": "2025-02-14T05:24:12.525Z",
        "end": null,
        "category": "Sports",
        "detail": "Detailed description for Sleek Accessory. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": true,
        "is_featured": false,
        "is_popular": false,
        "cat_info": {
            "title": "Sports"
        },
        "warehouse_info": {
            "warehouse": "Store 3"
        },
        "stock": 189,
        "rating": 4.8,
        "orders": 7526,
        "productState": "active"
    },
    {
        "id": 69483,
        "title": "Innovative Accessory",
        "image_url": "https://picsum.photos/150?random=64",
        "vendor": "Gustavo Distributors",
        "phone": "9852894318",
        "email": "contact@gustavodistributors.com",
        "start": "2025-02-13T05:24:12.525Z",
        "end": "2025-06-19T05:24:12.525Z",
        "category": "Home & Garden",
        "detail": "Detailed description for Innovative Accessory. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": false,
        "is_featured": true,
        "is_popular": false,
        "cat_info": {
            "title": "Home & Garden"
        },
        "warehouse_info": {
            "warehouse": "Store 1"
        },
        "stock": 8356,
        "rating": 1.2,
        "orders": 176,
        "productState": "inactive"
    },
    {
        "id": 69484,
        "title": "Modern Accessory",
        "image_url": "https://picsum.photos/150?random=65",
        "vendor": "Gustavo Distributors",
        "phone": "9883037700",
        "email": "contact@gustavodistributors.com",
        "start": "2025-02-12T05:24:12.525Z",
        "end": null,
        "category": "Fashion",
        "detail": "Detailed description for Modern Accessory. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": true,
        "is_featured": false,
        "is_popular": true,
        "cat_info": {
            "title": "Fashion"
        },
        "warehouse_info": {
            "warehouse": "Store 2"
        },
        "stock": 1493,
        "rating": 1,
        "orders": 9259,
        "productState": "out_of_stock"
    },
    {
        "id": 69485,
        "title": "GoPro HERO6 4K Action Camera - Black Gadget",
        "image_url": "https://picsum.photos/150?random=66",
        "vendor": "Gustavo Distributors",
        "phone": "9836399925",
        "email": "contact@gustavodistributors.com",
        "start": "2025-02-11T05:24:12.525Z",
        "end": null,
        "category": "Home & Garden",
        "detail": "Detailed description for GoPro HERO6 4K Action Camera - Black Gadget. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": false,
        "is_featured": false,
        "is_popular": false,
        "cat_info": {
            "title": "Home & Garden"
        },
        "warehouse_info": {
            "warehouse": "Store 3"
        },
        "stock": 2511,
        "rating": 2.7,
        "orders": 6820,
        "productState": "discontinued"
    },
    {
        "id": 69486,
        "title": "Heisenberg's Accessory",
        "image_url": "https://picsum.photos/150?random=67",
        "vendor": "Gustavo Distributors",
        "phone": "9822199557",
        "email": "contact@gustavodistributors.com",
        "start": "2025-02-10T05:24:12.526Z",
        "end": null,
        "category": "Fashion",
        "detail": "Detailed description for Heisenberg's Accessory. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": true,
        "is_featured": true,
        "is_popular": false,
        "cat_info": {
            "title": "Fashion"
        },
        "warehouse_info": {
            "warehouse": "Store 1"
        },
        "stock": 2309,
        "rating": 3.3,
        "orders": 6827,
        "productState": "inactive"
    },
    {
        "id": 69487,
        "title": "GoPro HERO6 4K Action Camera - Black Tool",
        "image_url": "https://picsum.photos/150?random=68",
        "vendor": "Coffee Traders",
        "phone": "9893409696",
        "email": "contact@coffeetraders.com",
        "start": "2025-02-09T05:24:12.526Z",
        "end": null,
        "category": "Electronics",
        "detail": "Detailed description for GoPro HERO6 4K Action Camera - Black Tool. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": false,
        "is_featured": false,
        "is_popular": false,
        "cat_info": {
            "title": "Electronics"
        },
        "warehouse_info": {
            "warehouse": "Store 2"
        },
        "stock": 9614,
        "rating": 3.3,
        "orders": 4271,
        "productState": "active"
    },
    {
        "id": 69488,
        "title": "GoPro HERO6 4K Action Camera - Black Device",
        "image_url": "https://picsum.photos/150?random=69",
        "vendor": "Gustavo Distributors",
        "phone": "9897657713",
        "email": "contact@gustavodistributors.com",
        "start": "2025-02-08T05:24:12.526Z",
        "end": null,
        "category": "Home & Garden",
        "detail": "Detailed description for GoPro HERO6 4K Action Camera - Black Device. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": true,
        "is_featured": false,
        "is_popular": true,
        "cat_info": {
            "title": "Home & Garden"
        },
        "warehouse_info": {
            "warehouse": "Store 3"
        },
        "stock": 1041,
        "rating": 2.4,
        "orders": 5696,
        "productState": "out_of_stock"
    },
    {
        "id": 69489,
        "title": "Smart Gadget",
        "image_url": "https://picsum.photos/150?random=70",
        "vendor": "Babaji Suppliers",
        "phone": "9859775530",
        "email": "contact@babajisuppliers.com",
        "start": "2025-02-07T05:24:12.526Z",
        "end": null,
        "category": "Home & Garden",
        "detail": "Detailed description for Smart Gadget. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, reprehenderit.",
        "status": false,
        "is_featured": true,
        "is_popular": false,
        "cat_info": {
            "title": "Home & Garden"
        },
        "warehouse_info": {
            "warehouse": "Store 1"
        },
        "stock": 9059,
        "rating": 1.1,
        "orders": 424,
        "productState": "inactive"
    }
]

const TablesPg = () => {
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
                                            <CiEdit size={20} className='cursor-pointer text-blue-600' />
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
                                    <Tooltip title="Apply Discount">
                                        <ButtonElm style={{ padding: '0 5px' }} type="text">
                                            <Text className='text-purple-600'>Discount</Text>
                                        </ButtonElm>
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
                                            <Text className='text-green-600'>Activate</Text>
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
                    case 'out_of_stock':
                        return (
                            <div className='cell-center'>
                                <Tooltip title="Restock">
                                    <ButtonElm style={{ padding: '0 5px' }} type="text">
                                        <Text className='text-blue-600'>Restock</Text>
                                    </ButtonElm>
                                </Tooltip>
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
            <Layout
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
            </Layout>

            <TestComp />
        </>
    );
};

export default TablesPg;




const TestComp = () => {
    const {
        token
    } = theme.useToken();

    const colorEntries = Object.entries(token).filter(([key]) => key.startsWith("color"));

    const isTextColor = (key: string) =>
        key.toLowerCase().includes("text") ||
        key.toLowerCase().includes("icon") ||
        key.toLowerCase().includes("link");

    return (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(170px,1fr))] gap-4 py-6">
            {colorEntries.map(([key, value]) => {
                const style = isTextColor(key)
                    ? {
                        display: "none",
                        backgroundColor: "#00ff00",
                        color: value,
                    }
                    : {
                        backgroundColor: value,
                        color: "#000",
                    };

                return (
                    <div
                        key={key}
                        className="rounded-2xl p-4 shadow flex flex-col gap-2 items-start"
                        style={style}
                    >
                        <div className="text-xs font-bold break-words">{key}</div>
                        <div className="text-sm">{value}</div>
                    </div>
                );
            })}
        </div>
    );
};