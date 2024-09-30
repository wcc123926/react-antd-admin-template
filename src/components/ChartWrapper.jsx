import React, { useEffect, useRef } from 'react';
import { theme } from 'antd';

const ChartWrapper = ({
    chartRef,
    option,
    renderChart,
    collapsed,
    height = "300px"
}) => {
    const chartInstanceRef = useRef(null);
    const {
        token: {
            padding,
            boxShadow,
            borderRadiusLG,
            colorBgContainer
        },
    } = theme.useToken();

    useEffect(() => {
        // Render the chart
        const chart = renderChart(chartRef, option);
        chartInstanceRef.current = chart;

        const handleResize = () => {
            if (chartInstanceRef.current) {
                chartInstanceRef.current.resize();
            }
        };

        const resizeObserver = new ResizeObserver(() => {
            handleResize();
        });

        resizeObserver.observe(chartRef.current); // Observe the chart container

        window.addEventListener('resize', handleResize); // Listen for window resize

        return () => {
            chart.dispose();
            resizeObserver.disconnect(); // Stop observing on unmount
            window.removeEventListener('resize', handleResize);
        };
    }, [option, renderChart, chartRef]);


    return (
        <div ref={chartRef}
            style={{
                backgroundColor: colorBgContainer,
                boxShadow: boxShadow,
                padding: padding,
                borderRadius: borderRadiusLG,
                width: '100%',
                height: height
            }}
        />
    );
};

export default ChartWrapper;
