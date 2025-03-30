import { Suspense, useMemo } from 'react';
import { theme } from 'antd';
import ChartWrapper from '../../../components/ChartWrapper';
import SuspenseLoading from '../../../components/Loading/SuspenseLoading';
import { TooltipComponentOption } from 'echarts/components'

// https://github.com/apache/echarts/issues/14723
type Unified<T> = Exclude<T, T[]>
type TooltipFormatterCallback = Exclude<NonNullable<TooltipComponentOption['formatter']>, string>
type TooltipFormatterParams = Parameters<TooltipFormatterCallback>[0]
type SingleTooltipFormatterParams = Unified<TooltipFormatterParams>
type MultipleTooltipFormatterParams = SingleTooltipFormatterParams[]

const seriesNames = {
    sales: 'Revenue',
    remaining: 'Remaining Units',
    booked: 'Units Sold',
    total: 'Total Units',
    event: 'Product',
} as const;

type SeriesNames = typeof seriesNames[keyof typeof seriesNames];

interface SeriesType {
    [event]: string;
    [total]: number;
    [booked]: number;
    [remaining]: number;
    [sales]: number;
}

const { booked, remaining, sales, total, event } = seriesNames;

const TicketSales = () => {

    const {
        token: { colorBgContainer }
    } = theme.useToken();


    const chartData: SeriesType[] = useMemo(() => [
        {
            [event]: "Smartphone X",
            [total]: 1000,
            [booked]: 850,
            [remaining]: 150,
            [sales]: 850000
        },
        {
            [event]: "Laptop Pro",
            [total]: 700,
            [booked]: 620,
            [remaining]: 80,
            [sales]: 930000
        },
        {
            [event]: "Wireless Earbuds",
            [total]: 2000,
            [booked]: 1800,
            [remaining]: 200,
            [sales]: 360000
        },
        {
            [event]: "Smartwatch",
            [total]: 1500,
            [booked]: 1400,
            [remaining]: 100,
            [sales]: 420000
        },
        {
            [event]: "Tablet Mini",
            [total]: 600,
            [booked]: 520,
            [remaining]: 80,
            [sales]: 520000
        },
        {
            [event]: "Gaming Console",
            [total]: 800,
            [booked]: 750,
            [remaining]: 50,
            [sales]: 600000
        },
        {
            [event]: "4K TV",
            [total]: 500,
            [booked]: 450,
            [remaining]: 50,
            [sales]: 900000
        },
        {
            [event]: "Bluetooth Speaker",
            [total]: 1200,
            [booked]: 1000,
            [remaining]: 200,
            [sales]: 200000
        },
        {
            [event]: "Drone Pro",
            [total]: 300,
            [booked]: 270,
            [remaining]: 30,
            [sales]: 810000
        },
        {
            [event]: "VR Headset",
            [total]: 400,
            [booked]: 320,
            [remaining]: 80,
            [sales]: 960000
        }
    ], []);


    const option = useMemo(() => ({
        backgroundColor: colorBgContainer,
        dataset: [
            {
                id: 'dataset_raw',
                source: chartData
            }
        ],
        title: {
            text: 'Sales and Revenue Overview'
        },
        tooltip: {
            trigger: 'axis',
            formatter: function (params: MultipleTooltipFormatterParams) {
                const data = params[0]?.data as SeriesType;
                const Product = data.Product;
                let tooltipContent = `
                    <div style="margin-bottom: 2px; ">
                        <p>${Product}</p> 
                    </div>
                    `;

                // Iterate over each series (Total, Booked, Remaining)
                params.forEach(item => {
                    const data = item.data as SeriesType;
                    const seriesName = item.seriesName as SeriesNames;
                    // Access the specific value for each series (Total, Booked, Remaining)
                    const value = data[seriesName]; // This will extract 'Total', 'Booked', or 'Remaining'
                    const newVal = item.seriesName === sales ? `$${value}` : value;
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
            { top: '90px', bottom: '55%' }, // First grid (for first chart)
            { top: '60%', } // Second grid (for second chart)
        ],
        xAxis: [
            { type: 'category', nameLocation: 'middle', gridIndex: 0 }, // First xAxis (for first chart)
            { type: 'category', nameLocation: 'middle', gridIndex: 1 }  // Second xAxis (for second chart)
        ],
        yAxis: [
            { name: 'Product', gridIndex: 0 }, // First yAxis (for first chart)
            { name: 'Revenue and Profit (USD)', gridIndex: 1 }  // Second yAxis (for second chart)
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
                                    formatter: 'Max Units Sold'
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
        <Suspense fallback={<SuspenseLoading />}>
            <ChartWrapper
                option={option}
                height='600px'
            />
        </Suspense>
    );
};

export default TicketSales;