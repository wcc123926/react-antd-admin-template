import React from 'react';
import { Layout } from 'antd';
import LineChart from './LineChart';
import { PieChartCategory, PieChartStatus } from './Charts/PieChart';
import LineChart2 from './LineChart2';
import TicketSales from './Charts/TicketSales';

const Home = () => {

    return (
        <div className='bg-transparent mt-3'>
            <h1 className='font-bold text-2xl my-4'>NEED NEW API FOR (EVENT STATUS OVERVIEW)</h1>
            <div className='grid grid-cols-[repeat(auto-fill,minmax(410px,1fr))] gap-5'>
                <Layout>
                    <PieChartCategory />
                </Layout>
                <Layout>
                    <PieChartStatus />
                </Layout>
            </div>

            <Layout className='mt-8' >
                <TicketSales />
            </Layout>

            {/* <Layout className='mt-8' >
                <LineChart />
            </Layout>

            <Layout className='mt-8' >
                <LineChart2 />
            </Layout> */}

        </div>
    );
};

export default Home;
