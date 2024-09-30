import React, { useRef, useCallback, useMemo } from 'react';
import * as echarts from 'echarts';
import { theme } from 'antd';
import { useSelector } from 'react-redux';
import ChartWrapper from '../../components/ChartWrapper';




export const PieChartCategory = () => {
    const {
        token: {
            colorBgContainer,
            borderRadius
        },
    } = theme.useToken();
    const lightTheme = useSelector((state) => state.storageReducer.lightTheme);
    const collapsed = useSelector((state) => state.storageReducer.collapse);

    const catChartRef = useRef(null);

    const renderChart = useCallback((chartRef, options) => {
        const chartInstance = echarts.init(chartRef.current, lightTheme ? null : "dark", { renderer: 'svg' });
        chartInstance.setOption(options);
        return chartInstance;
    }, [lightTheme]);


    const option = useMemo(() => ({
        backgroundColor: colorBgContainer,
        title: {
            text: 'Events Category Distribution',
            subtext: 'Events Category Distribution',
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
            orient: 'vertical',
            left: 'left',
            data: [
                'ContactUs',
                'Festivals',
                'LiveConcerts',
                'Marketing',
                'Movies',
                'Others',
                'Seminar',
                'Concert'
            ],
        },
        series: [
            {
                name: 'Events',
                type: 'pie',
                radius: '55%',
                center: ['50%', '55%'],
                data: [
                    { value: 234, name: 'ContactUs' },
                    { value: 310, name: 'Festivals' },
                    { value: 335, name: 'LiveConcerts' },
                    { value: 135, name: 'Marketing' },
                    { value: 420, name: 'Movies' },
                    { value: 420, name: 'Others' },
                    { value: 420, name: 'Seminar' },
                    { value: 420, name: 'Concert' },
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
            collapsed={collapsed}
            height='400px'
        />
    );
};


export const PieChartStatus = () => {
    const {
        token: {
            colorBgContainer,
            borderRadius
        },
    } = theme.useToken();
    const lightTheme = useSelector((state) => state.storageReducer.lightTheme);
    const collapsed = useSelector((state) => state.storageReducer.collapse);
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
            text: 'Events Status',
            subtext: 'Events Status Distribution',
            x: 'center',
        },
        tooltip: {
            trigger: 'item',
            formatter: "{a} <br/>{b} : {c} ({d}%)",
        },
        legend: {
            orient: 'vertical',
            left: 'left',
            data: ['Pending', 'Completed', 'Ongoing'],
        },
        toolbox: {
            feature: {
                saveAsImage: {}
            }
        },
        series: [
            {
                name: 'Events',
                type: 'pie',
                radius: '55%',
                center: ['50%', '55%'],
                data: [
                    { value: 335, name: 'Pending' },
                    { value: 310, name: 'Completed' },
                    { value: 234, name: 'Ongoing' },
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
            chartRef={statusChartRef}
            option={option}
            renderChart={renderChart}
            collapsed={collapsed}
            height='400px'
        />
    );
};
