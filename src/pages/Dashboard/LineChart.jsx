import React, { useCallback, useMemo, useRef } from 'react';
import * as echarts from 'echarts';
import { useGetEventApi } from '../../apis/eventManageApi';
import { useTicketCatDropApi } from '../../apis/dropdownApi';
import { theme } from 'antd';
import { useSelector } from 'react-redux';
import ChartWrapper from '../../components/ChartWrapper';


// Mock event data
const generateMockEventData = (numEvents, numBookingTypes) => {
    const eventTitles = [
        "Music Festival", "Tech Conference", "Comedy Show", "Art Exhibition",
        "Food Carnival", "Film Screening", "Startup Meetup", "Dance Competition",
        "Literature Fest", "Charity Gala"
    ];

    const ticketTypes = [
        "Children", "Adult", "Family", "worker", "managers", "staffs", "volunteers",
        "full package", "ola fare", "Discount", "free drinks", "visit", "Kids", "Parents", "Pass"
    ];

    const mockEventData = [];

    for (let i = 1; i <= numEvents; i++) {
        const bookingInfo = [];

        for (let j = 0; j < numBookingTypes; j++) {
            const sold = Math.floor(Math.random() * 300);
            const remaining = Math.floor(Math.random() * 100);
            const price = Math.random() > 0.1 ? Math.floor(Math.random() * 300) : 0; // Some tickets free

            bookingInfo.push({
                type: ticketTypes[j % ticketTypes.length], // Use the ticket types in a loop
                sold: sold,
                remaining: remaining,
                price: price
            });
        }

        mockEventData.push({
            id: i,
            title: eventTitles[i % eventTitles.length], // Rotate through event titles
            booking_info: bookingInfo
        });
    }

    return mockEventData;
};

const mockEventData = generateMockEventData(10, 15); // 10 events, 15 booking types per event



const LineChart = () => {
    const {
        token: { colorBgContainer }
    } = theme.useToken();

    const lightTheme = useSelector((state) => state.storageReducer.lightTheme);

    const chartRef = useRef(null);
    const chartInstanceRef = useRef(null); // To store the chart instance

    const { data: EventData, isPending } = useGetEventApi({
        status: "completed",
    }) || {};

    const { data: ticketCatDrop } = useTicketCatDropApi(true) || {};
    const data = mockEventData; // Use the mock event data
    const eventData = data;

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
                event.booking_info.find(ticket => ticket.type === type)?.sold || 0 // Sold tickets
            ),
        }));

        const remainingData = ticketTypes.map(type => ({
            name: `${type} Remaining`,
            type: 'line',
            data: data?.map(event =>
                event.booking_info.find(ticket => ticket.type === type)?.remaining || 0 // Remaining tickets
            ),
        }));

        return { eventNames, seriesData: [...seriesData] }; // Combine sold and remaining series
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
            type: 'scroll',
            top: '10%',
            left: 0,
            right: 0,
            data: seriesData.map(series => series.name)
        },
        grid: {
            right: 0,
            top: '20%',
            bottom: '10%',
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


    return (
        <ChartWrapper
            chartRef={chartRef}
            option={option}
            renderChart={renderChart}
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

/**
 * total tickets / sold per latest event.
 * 
 */


/**
 * 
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
 */