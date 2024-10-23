import React, { useEffect, useRef } from 'react';
import { theme } from 'antd';
import { debounce } from 'lodash';

const ChartWrapper = ({
    chartRef,
    option,
    renderChart,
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
        const chart = renderChart(chartRef, option);
        chartInstanceRef.current = chart;

        const handleResize = debounce(() => {
            if (chartInstanceRef.current) {
                chartInstanceRef.current.resize();
            }
        }, 50);

        const resizeObserver = new ResizeObserver(() => {
            handleResize();
        });

        resizeObserver.observe(chartRef.current);

        window.addEventListener('resize', handleResize);

        return () => {
            chart.dispose();
            resizeObserver.disconnect();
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
