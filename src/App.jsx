import React from 'react'
import Sidebar from './layout/Sidebar'
import { Route, Routes } from 'react-router-dom'
import { ArtistsManage, EventsManage, Home, Login, NotFound, Profile, Settings, Support } from './pages'
import RequireAuth from './layout/RequireAuth'
import { ConfigProvider, theme } from 'antd';
import TicketsManage from './pages/TicketsManage/TicketsManage'
import { useSelector } from 'react-redux'
import BreadCrumbElm from './layout/BreadCrumbElm'


const App = () => {

    const lightTheme = useSelector((state) => state.storageReducer.lightTheme);
    const newTheme = lightTheme ? theme.defaultAlgorithm : theme.darkAlgorithm;

    const {
        token: { colorText, boxShadow, colorBgLayout, colorBgContainer }
    } = theme.useToken();


    // useEffect(() => {
    //     const detectDevTools = () => {
    //         const checkDevTools = () => {
    //             if (console.log.toString().length > 0) {
    //                 // window.location.assign('/google.com');
    //                 // window.location.replace('/google.com');
    //                 debugger;
    //             }
    //         };
    //         let checkInterval = setInterval(() => {
    //             checkDevTools();
    //         }, 1000);
    //         window.addEventListener('unload', () => {
    //             clearInterval(checkInterval);
    //         });
    //     };

    //     detectDevTools();
    // }, []);



    // const detectConsole = useCallback(() => {
    //     let checkConsole = setInterval(() => {
    //         if (window.console && (console.log.toString().length > 0)) {
    //             clearInterval(checkConsole);
    //             debugger; // Enter debugger mode when console is open
    //             // navigate("/404")
    //         }
    //     }, 1000); // Check every second
    // }, [navigate]);

    // // Call the detection functions when the component mounts
    // useEffect(() => {
    //     detectConsole();
    // }, [detectConsole]);

    return (
        <div>

            <ConfigProvider
                theme={{
                    algorithm: newTheme,
                    token: {
                        colorBgContainer: lightTheme ? colorBgContainer : '#141414',
                        colorBgLayout: lightTheme ? colorBgLayout : '#080808',
                        colorBgContainerSecondary: lightTheme ? '#FAFAFA' : '#191919',
                        boxShadow: lightTheme
                            ? boxShadow
                            : 'rgba(0, 0, 0, 1) 0px -2px 10px',
                    },
                }}
            >
                <div style={{ color: colorText }}>
                    <Routes>

                        <Route path='/login' element={<Login />} />
                        <Route path='*' element={<NotFound />} />

                        <Route element={<RequireAuth />}>
                            <Route element={<Sidebar />}>

                                <Route path='/' element={<Home />} />

                                <Route element={<BreadCrumbElm />}>
                                    <Route path='/events-management' element={<EventsManage />} />
                                    <Route path='/tickets-management' element={<TicketsManage />} />
                                    <Route path='/mass-notification/options' element={<NotFound />} />
                                    <Route path='/support' element={<Support />} />
                                    <Route path='/settings' element={<Settings />} />
                                    <Route path='/settings/profile' element={<Profile />} />
                                    <Route path='/artists-management' element={<ArtistsManage />} />
                                </Route>
                            </Route>
                        </Route>

                    </Routes>
                </div>
            </ConfigProvider>
        </div >
    )
}

export default App