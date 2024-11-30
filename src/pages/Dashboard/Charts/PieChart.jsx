import { useRef, useCallback, useMemo } from 'react';
import * as echarts from 'echarts';
import { theme } from 'antd';
import { useSelector } from 'react-redux';
import ChartWrapper from '../../../components/ChartWrapper';


export const PieChartCategory = () => {
    const {
        token: {
            colorBgContainer,
            borderRadius
        },
    } = theme.useToken();
    const lightTheme = useSelector((state) => state.storageReducer.lightTheme);

    const catChartRef = useRef(null);

    const renderChart = useCallback((chartRef, options) => {
        const chartInstance = echarts.init(chartRef.current, lightTheme ? null : "dark", { renderer: 'svg' });
        chartInstance.setOption(options);
        return chartInstance;
    }, [lightTheme]);


    const option = useMemo(() => ({
        backgroundColor: colorBgContainer,
        title: {
            text: 'Product Category Distribution',
            subtext: 'Sales Distribution by Product Categories',
            x: 'center',
        },
        tooltip: {
            trigger: 'item',
            formatter: "{a} <br/>{b} : {c} ({d}%)",
            position: "right"
        },
        toolbox: {
            feature: {
                saveAsImage: {}
            }
        },
        legend: {
            orient: 'horizontal',
            left: 'center',
            bottom: '0',
            data: [
                'Smartphones',
                'Laptops',
                'Tablets',
                'Accessories',
                'Smartwatches',
                'TVs',
                'Gaming Consoles'
            ],
        },
        series: [
            {
                name: 'Sales',
                type: 'pie',
                radius: '55%',
                center: ['50%', '50%'],
                data: [
                    { value: 150, name: 'Smartphones' },
                    { value: 120, name: 'Laptops' },
                    { value: 100, name: 'Tablets' },
                    { value: 200, name: 'Accessories' },
                    { value: 130, name: 'Smartwatches' },
                    { value: 90, name: 'TVs' },
                    { value: 80, name: 'Gaming Consoles' },
                ],
                itemStyle: {
                    borderRadius: borderRadius,
                    borderWidth: 2,
                },
            },
        ],
    }), [colorBgContainer, borderRadius]);


    return (
        <ChartWrapper
            chartRef={catChartRef}
            option={option}
            renderChart={renderChart}
            height='400px'
        />
    );
};

/************************************************************************************************* */
export const PieChartStatus = () => {
    const {
        token: {
            colorBgContainer,
            borderRadius
        },
    } = theme.useToken();


    const statusData = useMemo(() => [
        { value: 80, name: "Pending" },
        { value: 150, name: "Shipped" },
        { value: 300, name: "Delivered" },
    ], []);

    const lightTheme = useSelector((state) => state.storageReducer.lightTheme);
    const statusChartRef = useRef(null);
    const chartInstanceRef = useRef(null); // To store the chart instance

    const renderChart = useCallback((chartRef, options) => {
        const chartInstance = echarts.init(chartRef.current, lightTheme ? null : "dark", { renderer: 'svg' });
        chartInstance.setOption(options);
        chartInstanceRef.current = chartInstance; // Store instance in ref
        return chartInstance;
    }, [lightTheme]);

    const option = useMemo(() => ({
        backgroundColor: colorBgContainer,
        title: {
            text: 'Order Status Overview',
            subtext: 'Distribution of Pending, Shipped, and Delivered Orders',
            x: 'center',
        },
        tooltip: {
            trigger: 'item',
            formatter: "{a} <br/>{b} : {c} ({d}%)",
        },
        legend: {
            orient: 'vertical',
            left: 'left',
            bottom: '0',
            data: ["Pending", "Shipped", "Delivered"],
        },
        toolbox: {
            feature: {
                saveAsImage: {}
            }
        },
        series: [
            {
                name: 'Orders',
                type: 'pie',
                radius: '55%',
                center: ['50%', '55%'],
                data: statusData,
                itemStyle: {
                    borderRadius: borderRadius,
                    borderWidth: 2,
                },
            },
        ],
    }), [colorBgContainer, borderRadius, statusData]);

    return (
        <ChartWrapper
            chartRef={statusChartRef}
            option={option}
            renderChart={renderChart}
            height='400px'
        />
    );
};
