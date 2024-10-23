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

const mockEventData = generateMockEventData(12, 15); // 10 events, 15 booking types per event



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

    // const { data: ticketCatDrop } = useTicketCatDropApi(true) || {};

    const ticketCatDrop = {
        ticket_kinds: [
            { id: 1, title: "Children" },
            { id: 2, title: "Adult" },
            { id: 3, title: "Family" },
            { id: 4, title: "worker" },
            { id: 5, title: "managers" },
            { id: 6, title: "staffs" },
            { id: 7, title: "volunteers" },
            { id: 8, title: "full package" },
            { id: 9, title: "ola fare" },
            { id: 10, title: "Discount" },
            { id: 11, title: "free drinks" },
            { id: 12, title: "visit" },
            { id: 13, title: "Kids" },
            { id: 14, title: "Parents" },
            { id: 15, title: "Pass" }
        ]
    };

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

    // Processing Event Data: Keep sold and remaining data
    const processEventData = useCallback((data) => {
        const eventNames = data?.map(event => event.title);
        const ticketTypes = ticketCatDrop?.ticket_kinds?.length
            ? ticketCatDrop.ticket_kinds.map(val => val.title)
            : [];

        // Combine sold and remaining data into a single series per ticket type
        const seriesData = ticketTypes.map(type => ({
            name: type, // One name per ticket type (controls both sold and remaining)
            soldData: data?.map(event => event.booking_info.find(ticket => ticket.type === type)?.sold || 0),
            remainingData: data?.map(event => event.booking_info.find(ticket => ticket.type === type)?.remaining || 0)
        }));

        return { eventNames, seriesData };
    }, [ticketCatDrop?.ticket_kinds]);

    // Tooltip formatter with correct value extraction
    const formatter = (params) => {
        let result = `<div><strong>${params[0].name} (Sold/Remaining)</strong><br/>`;

        params.forEach((param) => {
            const sold = param.seriesName.includes('Remaining') ? 0 : param.value;
            const remaining = param.seriesName.includes('Remaining')
                ? param.value
                : params.find(p => p.seriesName === `${param.seriesName} Remaining`)?.value || 0;

            const marker = param.marker;

            result += `<div style="display: flex; justify-content: space-between; margin: 2px 0;">
                      <span>${marker}${param.seriesName.replace(' Remaining', '')}:</span> 
                      <strong>${sold}/${remaining}</strong>
                   </div>`;
        });

        result += '</div>';
        return result;
    };


    const { eventNames, seriesData } = processEventData(eventData);

    const option = useMemo(() => ({
        backgroundColor: colorBgContainer,
        title: {
            text: 'Sales Per Event by Ticket Type',
        },
        tooltip: {
            trigger: 'axis',
            formatter: formatter, // Use updated formatter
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
        series: seriesData.flatMap(series => ([
            {
                name: series.name,
                type: 'line',
                data: series.soldData,  // Sold data line
                emphasis: {
                    focus: 'series', // Focus on sold line
                    blurScope: 'coordinateSystem', // Make other lines blurry
                },
                lineStyle: {
                    width: 2,
                },
                // Add event listeners to manually trigger focusing counterpart
                onMouseOver: function (params) {
                    const chart = params.chart;
                    chart.dispatchAction({
                        type: 'highlight',
                        seriesName: `${series.name} Remaining`
                    });
                },
                onMouseOut: function (params) {
                    const chart = params.chart;
                    chart.dispatchAction({
                        type: 'downplay',
                        seriesName: `${series.name} Remaining`
                    });
                }

            },
            {
                name: `${series.name} Remaining`,  // Remaining data line
                type: 'line',
                data: series.remainingData,
                lineStyle: {
                    type: 'dashed',
                },
                emphasis: {
                    focus: 'series', // Focus on remaining line
                    blurScope: 'coordinateSystem',
                },
                // Trigger highlighting the sold line when this line is focused
                onMouseOver: function (params) {
                    const chart = params.chart;
                    chart.dispatchAction({
                        type: 'highlight',
                        seriesName: series.name // Highlight sold line
                    });
                },
                onMouseOut: function (params) {
                    const chart = params.chart;
                    chart.dispatchAction({
                        type: 'downplay',
                        seriesName: series.name // Downplay sold line
                    });
                }
            }
        ])),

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