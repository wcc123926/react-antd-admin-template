import { useMemo } from 'react';
import { theme } from 'antd';
import ChartWrapper from '../../../components/ChartWrapper';

const PieChartStatus = () => {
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
            option={option}
            height='400px'
        />
    );
};

export default PieChartStatus
