// import React, { useState } from 'react';
// import ReactECharts from 'echarts-for-react';
// import { Layout, theme, Typography } from 'antd';

// const { Text } = Typography;

// const Home = () => {
//     const {
//         token: {
//             colorBgContainer,
//             colorTextSecondary,
//             colorText,
//             colorBgContainerSecondary,
//             borderRadius,
//             boxShadow,
//             borderRadiusLG,
//             paddingLG
//         },
//     } = theme.useToken();

//     const option = {
//         title: {
//             text: null,
//             // text: 'User Visit Sources',
//             subtext: 'Events Category Distribution',
//             x: 'center',
//             textStyle: {
//                 color: colorText, // ECharts internal text color
//             },
//             subtextStyle: {
//                 color: colorTextSecondary, // ECharts internal subtext color
//             },
//         },
//         tooltip: {
//             trigger: 'item',
//             formatter: "{a} <br/>{b} : {c} ({d}%)",
//             backgroundColor: colorBgContainerSecondary, // Tooltip background
//             textStyle: {
//                 color: colorText, // Tooltip text color
//             },
//         },
//         legend: {
//             orient: 'vertical',
//             left: 'left',
//             textStyle: {
//                 color: colorText, // Legend text color
//             },
//             data: ['Direct', 'Email Marketing', 'Affiliate Ads', 'Video Ads', 'Search Engines'],
//         },
//         series: [
//             {
//                 name: 'Visit Sources',
//                 type: 'pie',
//                 radius: '55%',
//                 center: ['50%', '60%'],
//                 data: [
//                     { value: 335, name: 'Direct' },
//                     { value: 310, name: 'Email Marketing' },
//                     { value: 234, name: 'Affiliate Ads' },
//                     { value: 135, name: 'Video Ads' },
//                     { value: 420, name: 'Search Engines' }
//                 ],
//                 itemStyle: {
//                     borderRadius: borderRadius, // Pie slices border radius
//                     borderColor: colorBgContainer, // Border color
//                     borderWidth: 2,
//                 },
//                 label: {
//                     color: colorText, // Adjust label color based on Ant Design token
//                     // textBorderWidth: 0, // Remove text border to avoid glow effect
//                     // textShadowBlur: 0,  // Remove any text shadow
//                 },
//                 emphasis: {
//                     label: {
//                         show: true,
//                         fontSize: '16',
//                         fontWeight: 'bold',
//                         textShadowBlur: 0,  // Ensure no shadow when focused
//                         color: colorTextSecondary, // Emphasis label color
//                     },
//                 },
//             },
//         ],
//     };


//     const [count, setCount] = useState(0);

//     const onChartReady = (echarts) => {
//         // console.log('echarts is ready', echarts);
//     };

//     const onChartClick = (param, echarts) => {
//         console.log(param, echarts);
//         setCount(count + 1);
//     };

//     const onChartLegendselectchanged = (param, echarts) => {
//         console.log(param, echarts);
//     };

//     return (
//         <div className='bg-transparent mt-3 grid grid-cols-2 gap-5'>
//             <Layout className='p-2'
//                 style={{
//                     background: colorBgContainer,
//                     boxShadow: boxShadow,
//                     borderRadius: borderRadiusLG,
//                     padding: paddingLG
//                 }}
//             >
//                 <ReactECharts
//                     option={option}
//                     style={{
//                         height: 400,
//                     }}
//                     onChartReady={onChartReady}
//                 />
//             </Layout>
//             <Layout className='p-2'
//                 style={{
//                     background: colorBgContainer,
//                     boxShadow: boxShadow,
//                     borderRadius: borderRadiusLG,
//                 }}
//             >
//                 <ReactECharts
//                     option={option}
//                     style={{
//                         height: 400,
//                     }}
//                     onChartReady={onChartReady}
//                 />
//             </Layout>
//         </div>
//     );
// };

// export default Home;
// /**
//     // onEvents={{
//     //     'click': onChartClick,
//     //     'legendselectchanged': onChartLegendselectchanged
//     // }}
//  */