import React from 'react';
import { Layout } from 'antd';
import LineChart from './LineChart';
import { PieChartCategory, PieChartStatus } from './PieChart';

const Home = () => {

    return (
        <div className='bg-transparent mt-3'>
            <div className='grid grid-cols-[repeat(auto-fill,minmax(410px,1fr))] gap-5'>
                <Layout>
                    <PieChartCategory />
                </Layout>
                <Layout>
                    <PieChartStatus />
                </Layout>
            </div>

            <Layout className='mt-8' >
                <LineChart />
            </Layout>
        </div>
    );
};

export default Home;
