import React, { useCallback, useMemo, useRef } from 'react';
import * as echarts from 'echarts';
import { useGetEventApi } from '../../apis/eventManageApi';
import { useTicketCatDropApi } from '../../apis/dropdownApi';
import { theme } from 'antd';
import { useSelector } from 'react-redux';
import ChartWrapper from '../../components/ChartWrapper';


const LineChart = () => {
    const {
        token: { colorBgContainer }
    } = theme.useToken();

    const lightTheme = useSelector((state) => state.storageReducer.lightTheme);
    const collapsed = useSelector((state) => state.storageReducer.collapse);

    const chartRef = useRef(null);
    const chartInstanceRef = useRef(null); // To store the chart instance

    const { data, isPending } = useGetEventApi({
        status: "completed"
    }) || {};

    const { data: ticketCatDrop } = useTicketCatDropApi(true) || {};

    const eventData = data?.data;


    const renderChart = useCallback((chartRef, options) => {
        const chartInstance = echarts.init(chartRef.current, lightTheme ? null : "dark", {
            renderer: 'svg'
        });
        chartInstance.setOption(options);
        chartInstanceRef.current = chartInstance; // Store instance in ref
        return chartInstance;
    }, [lightTheme]);

    const processEventData = useCallback((data) => {
        const eventNames = data?.map(event => event.title);
        const ticketTypes = ticketCatDrop?.ticket_kinds?.length ? ticketCatDrop.ticket_kinds.map(val => (val.title)) : [];

        const seriesData = ticketTypes.map(type => ({
            name: type,
            type: 'line',
            data: data?.map(event =>
                event.ticket_info.find(ticket => ticket.type === type)?.sold || 0
            ),
        }));

        return { eventNames, seriesData };
    }, [ticketCatDrop?.ticket_kinds]);

    const { eventNames, seriesData } = processEventData(eventData);

    const option = useMemo(() => ({
        backgroundColor: colorBgContainer,
        title: {
            text: 'Sales Per Event by Ticket Type',
        },
        tooltip: {
            trigger: 'axis',
        },
        legend: {
            orient: 'horizontal',
            align: 'auto',
            type: 'scroll', // Scrolls the legend if it overflows
            top: '10%', // Place the legend below the title
            right: '10%', // Adjust distance from the right of the container
            data: seriesData.map(series => series.name)
        },
        grid: {
            left: '10%',   // Distance from the left edge of the container
            right: '10%',  // Distance from the right edge of the container
            top: '20%',    // Distance from the top edge of the container
            bottom: '10%', // Distance from the bottom edge of the container
            containLabel: true // Ensures labels are fully displayed
        },
        xAxis: {
            type: 'category',
            data: eventNames // Event names from the processed data
        },
        yAxis: {
            type: 'value'
        },
        toolbox: {
            feature: {
                saveAsImage: {}
            }
        },
        series: seriesData // Line chart series for each ticket type
    }), [eventNames, seriesData, colorBgContainer]);


    // useEffect(() => {
    //     const chart = renderChart(chartRef, option);
    //     const handleResize = () => {
    //         if (chartInstanceRef.current) { chartInstanceRef.current.resize(); }
    //     };
    //     window.addEventListener('resize', handleResize);
    //     return () => {
    //         chart.dispose();
    //         window.removeEventListener('resize', handleResize);
    //     };
    // }, [option, renderChart, collapsed]);

    // useEffect(() => {
    //     setTimeout(() => {
    //         if (chartInstanceRef.current) { chartInstanceRef.current.resize(); }
    //     }, 200);
    // }, [collapsed]);


    return (
        <ChartWrapper
            chartRef={chartRef}
            option={option}
            renderChart={renderChart}
            collapsed={collapsed}
            height='400px'
        />
    )
};

export default LineChart;

/**
 * 
 * we makin two lines. one for total tickets, 
 * another for remaining;
 * 
 * and maybe a report for earnings from each tickets too?
 * 
 * For dashboard, we also gonna show latest featured nd popular datas
 * Not in table and only few datas. skip the detail, go with important stuffs
 * like name, image and other relevant stuffs which you wanna check first before anything else in a table
 */