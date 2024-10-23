import React, { useRef, useCallback, useMemo } from 'react';
import * as echarts from 'echarts';
import { theme } from 'antd';
import { useSelector } from 'react-redux';
import ChartWrapper from '../../../components/ChartWrapper';
import { useGetEventApi } from '../../../apis/eventManageApi';
import { sKey } from '../../EventsManage/EventsManage';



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
            text: 'Events Category Distribution',
            subtext: 'Events Category Distribution of Ongoing Events',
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
                center: ['50%', '50%'],
                data: [
                    { value: 10, name: 'Festivals' },
                    { value: 10, name: 'LiveConcerts' },
                    { value: 10, name: 'Marketing' },
                    { value: 14, name: 'Movies' },
                    { value: 13, name: 'Others' },
                    { value: 15, name: 'Seminar' },
                    { value: 11, name: 'Concert' },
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

    const { data: completed } = useGetEventApi({
        status: sKey.Completed,
        page: 1
    }) || {};

    const { data: ongoing } = useGetEventApi({
        status: sKey.Ongoing,
        page: 1
    }) || {};

    const { data: pending } = useGetEventApi({
        status: sKey.Pending,
        page: 1
    }) || {};

    const statusData = useMemo(() => [
        { value: pending?.total, name: "Pending" },
        { value: completed?.total, name: "Completed" },
        { value: ongoing?.total, name: "Ongoing" },
    ], [completed?.total, ongoing?.total, pending?.total])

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
            text: 'Event Status Overview',
            subtext: 'Event Status Distribution: Ongoing, Pending, and Completed',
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
            data: ["Ongoing", "Completed", "Pending"],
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
