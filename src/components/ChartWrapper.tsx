import { useCallback, useEffect, useRef } from 'react';
import { theme } from 'antd';
import { debounce } from 'lodash';
import { useAppSelector } from '../redux/store';
import * as echarts from 'echarts';
import { ECBasicOption } from 'echarts/types/dist/shared';

interface ChartWrapperProps {
    option: ECBasicOption;
    height?: string | number;
};

const ChartWrapper: React.FC<ChartWrapperProps> = ({
    option,
    height = "300px"
}) => {

    const chartRef = useRef<HTMLDivElement>(null);
    const chartInstanceRef = useRef<echarts.EChartsType>(null);
    const {
        token: {
            padding,
            boxShadow,
            borderRadiusLG,
            colorBgContainer
        },
    } = theme.useToken();

    const lightTheme = useAppSelector((state) => state.storageSlice.lightTheme);

    const renderChart = useCallback((
        chartRef: React.RefObject<HTMLDivElement | null>,
        options: ECBasicOption
    ) => {
        if (!chartRef.current) {
            throw new Error('Chart container not mounted');
        }
        const chartInstance = echarts.init(chartRef.current, lightTheme ? null : "dark", {
            renderer: 'svg'
        });
        chartInstance.setOption(options);
        chartInstanceRef.current = chartInstance;
        return chartInstance;
    }, [lightTheme]);

    useEffect(() => {
        if (!chartRef.current) return;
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
