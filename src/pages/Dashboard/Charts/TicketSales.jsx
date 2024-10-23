import { useCallback, useMemo, useRef } from 'react';
import * as echarts from 'echarts';
import { theme } from 'antd';
import { useSelector } from 'react-redux';
import ChartWrapper from '../../../components/ChartWrapper';
import { useGetDashboardApi } from '../../../apis/eventManageApi';


const seriesNames = {
    sales: 'Revenue',
    remaining: 'Remaining Tickets',
    booked: 'Booked Tickets',
    total: 'Total Tickets',
    event: 'Event'
}
const { booked, remaining, sales, total, event } = seriesNames;

const TicketSales = () => {

    const {
        token: { colorBgContainer }
    } = theme.useToken();

    const lightTheme = useSelector((state) => state.storageReducer.lightTheme);

    const chartRef = useRef(null);
    const chartInstanceRef = useRef(null);

    const renderChart = useCallback((chartRef, options) => {
        const chartInstance = echarts.init(chartRef.current, lightTheme ? null : "dark", {
            renderer: 'svg'
        });
        chartInstance.setOption(options);
        chartInstanceRef.current = chartInstance;
        return chartInstance;
    }, [lightTheme]);


    const { data: eventData } = useGetDashboardApi() || {};
    const latestEvents = eventData?.data.slice(0, 10) || [];

    const chartData = latestEvents.map(val => ({
        [event]: val.title || "Unknown Event",
        [total]: val.ticket_info?.reduce((acc, ticket) => acc + (ticket?.total || 0), 0) || 0,
        [booked]: val.ticket_info?.reduce((acc, ticket) => acc + (ticket?.booked || 0), 0) || 0,
        [remaining]: val.ticket_info?.reduce((acc, ticket) => acc + (ticket?.remaining || 0), 0) || 0,
        [sales]: val.booking_info?.reduce((acc, data) =>
            acc + ((data?.total_ticket || 0) * (data?.price || 0)), 0) || 0
    }));

    // const chartData = useMemo(() => [
    //     {
    //         [event]: "Music Fest",
    //         [total]: 250,
    //         [booked]: 200,
    //         [remaining]: 50,
    //         [sales]: 30000
    //     },
    //     {
    //         [event]: "Tech Conference",
    //         [total]: 500,
    //         [booked]: 450,
    //         [remaining]: 50,
    //         [sales]: 75000
    //     },
    //     {
    //         [event]: "Art Exhibition",
    //         [total]: 100,
    //         [booked]: 75,
    //         [remaining]: 25,
    //         [sales]: 11250
    //     },
    //     {
    //         [event]: "Food Fair",
    //         [total]: 300,
    //         [booked]: 280,
    //         [remaining]: 20,
    //         [sales]: 42000
    //     },
    //     {
    //         [event]: "Film Screening",
    //         [total]: 120,
    //         [booked]: 95,
    //         [remaining]: 25,
    //         [sales]: 19000
    //     },
    //     {
    //         [event]: "Workshop",
    //         [total]: 80,
    //         [booked]: 70,
    //         [remaining]: 10,
    //         [sales]: 14000
    //     },
    //     {
    //         [event]: "Sports Event",
    //         [total]: 600,
    //         [booked]: 500,
    //         [remaining]: 100,
    //         [sales]: 100000
    //     },
    //     {
    //         [event]: "Comedy Night",
    //         [total]: 200,
    //         [booked]: 150,
    //         [remaining]: 50,
    //         [sales]: 22500
    //     },
    //     {
    //         [event]: "Dance Show",
    //         [total]: 220,
    //         [booked]: 180,
    //         [remaining]: 40,
    //         [sales]: 27000
    //     },
    //     {
    //         [event]: "Charity Gala",
    //         [total]: 400,
    //         [booked]: 100,
    //         [remaining]: 300,
    //         [sales]: 8000
    //     }
    // ], []);


    const option = useMemo(() => ({
        backgroundColor: colorBgContainer,
        dataset: [
            {
                id: 'dataset_raw',
                source: chartData
            }
        ],
        title: {
            text: 'Latest Events: Tickets and Sales Overview'
        },
        tooltip: {
            trigger: 'axis',
            formatter: function (params) {
                const totalSales = params[0].data.TotalSales;
                const Event = params[0].data.Event;
                let tooltipContent = `
                    <div style="margin-bottom: 2px; ">
                        <p>${Event}</p> 
                    </div>
                    `;

                // Iterate over each series (Total, Booked, Remaining)
                params.forEach(item => {
                    // Access the specific value for each series (Total, Booked, Remaining)
                    const value = item.data[item.seriesName]; // This will extract 'Total', 'Booked', or 'Remaining'
                    const newVal = item.seriesName === sales ? `$${value}` : value;
                    console.log(item.seriesName === sales)
                    tooltipContent += `
                        <div style="display: flex; justify-content: space-between; align-items: center; gap: 2rem">
                            <span>${item.marker} ${item.seriesName}</span>
                            <span style="font-weight: bold;">${newVal}</span>
                        </div>
                    `;
                });

                return tooltipContent;
            }
        },
        grid: [
            { top: '90px', bottom: '50%' }, // First grid (for first chart)
            { top: '60%', } // Second grid (for second chart)
        ],
        xAxis: [
            { type: 'category', nameLocation: 'middle', gridIndex: 0 }, // First xAxis (for first chart)
            { type: 'category', nameLocation: 'middle', gridIndex: 1 }  // Second xAxis (for second chart)
        ],
        yAxis: [
            { name: 'Tickets', gridIndex: 0 }, // First yAxis (for first chart)
            { name: 'Revenue (AUD)', gridIndex: 1 }  // Second yAxis (for second chart)
        ],

        toolbox: {
            show: true,
            feature: {
                dataZoom: {
                    yAxisIndex: 'none'
                },
                magicType: { type: ['line', 'bar'] },
                restore: {},
                saveAsImage: {}
            }
        },
        legend: {
            orient: 'horizontal',
            type: 'scroll',
            top: '30px',
            left: 0,
            right: 0,
        },
        series: [
            {
                type: 'line',
                name: total,
                xAxisIndex: 0,
                yAxisIndex: 0,
                encode: {
                    x: event,
                    y: total,
                    tooltip: total
                },
                markLine: {
                    data: [{ type: 'average', name: 'Avg' }]
                }
            },
            {
                type: 'line',
                name: booked,
                xAxisIndex: 0,
                yAxisIndex: 0,
                encode: {
                    x: event,
                    y: booked,
                    tooltip: booked
                },
                markPoint: {
                    data: [
                        { type: 'max', name: 'Max' },
                        { type: 'min', name: 'Min' }
                    ]
                },
                markLine: {
                    data: [
                        { type: 'average', name: 'Avg' },
                        [
                            {
                                symbol: 'none',
                                x: '90%',
                                yAxis: 'max'
                            },
                            {
                                symbol: 'circle',
                                label: {
                                    position: 'start',
                                    formatter: 'Max Booked'
                                },
                                type: 'max',
                                name: booked
                            }
                        ]
                    ]
                }
            },
            {
                type: 'line',
                name: remaining,
                xAxisIndex: 0,
                yAxisIndex: 0,
                lineStyle: {
                    type: 'dashed'
                },
                encode: {
                    x: event,
                    y: remaining,
                    tooltip: remaining
                },
                markLine: {
                    data: [{ type: 'average', name: 'Avg' }]
                }
            },
            {
                type: 'line',
                name: sales,
                xAxisIndex: 1,
                yAxisIndex: 1,
                encode: {
                    x: event,
                    y: sales,
                    tooltip: sales
                },
                markPoint: {
                    data: [
                        { type: 'max', name: 'Max' },
                        { type: 'min', name: 'Min' }
                    ]
                },
                markLine: {
                    data: [
                        { type: 'average', name: 'Avg' },
                        [
                            {
                                symbol: 'none',
                                x: '90%',
                                yAxis: 'max',
                            },
                            {
                                symbol: 'circle',
                                label: {
                                    position: 'start',
                                    formatter: 'Max Revenue'
                                },
                                type: 'max',
                                name: sales
                            }
                        ]
                    ]
                }
            },
        ]

    }), [colorBgContainer, chartData]);

    return (
        <ChartWrapper
            chartRef={chartRef}
            option={option}
            renderChart={renderChart}
            height='800px'
        />
    );
};

export default TicketSales;