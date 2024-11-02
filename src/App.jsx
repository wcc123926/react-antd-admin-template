import React, { useEffect } from 'react'
import Sidebar from './layout/Sidebar'
import { Route, Routes } from 'react-router-dom'
import { ArtistsManage, EventsManage, Home, Login, NotFound, Profile, Support, TicketsManage, VenueManage } from './pages'
import RequireAuth from './layout/RequireAuth'
import { ConfigProvider, theme } from 'antd';
import { useSelector } from 'react-redux'
import BreadCrumbElm from './layout/BreadCrumbElm'


const App = () => {

    const lightTheme = useSelector((state) => state.storageReducer.lightTheme);
    const newTheme = lightTheme ? theme.defaultAlgorithm : theme.darkAlgorithm;

    const {
        token: { colorText, boxShadow, colorBgLayout, colorBgContainer }
    } = theme.useToken();

    useEffect(() => {
        document.body.style.backgroundColor = lightTheme ? '#FAFAFA' : '#080808';
    }, [lightTheme]);

    return (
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
            <div style={{ color: colorText, minHeight: '100vh' }}>
                <Routes>

                    <Route path='/login' element={<Login />} />

                    <Route element={<RequireAuth />}>
                        <Route element={<Sidebar />}>

                            <Route path='/' element={<Home />} />

                            <Route element={<BreadCrumbElm />}>
                                <Route path='*' element={<NotFound />} />
                                <Route path='/events-management' element={<EventsManage />} />
                                <Route path='/tickets-management' element={<TicketsManage />} />
                                <Route path='/mass-notification/options' element={<NotFound />} />
                                <Route path='/support' element={<Support />} />
                                <Route path='/settings/profile' element={<Profile />} />
                                <Route path='/artists-management' element={<ArtistsManage />} />
                                <Route path='/venue-management' element={<VenueManage />} />
                            </Route>
                        </Route>
                    </Route>

                </Routes>
            </div>
        </ConfigProvider>
    )
}

export default App