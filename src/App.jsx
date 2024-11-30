import { useEffect, useMemo } from 'react'
import Sidebar from './layout/Sidebar'
import { Route, Routes } from 'react-router-dom'
import { Home, Login, NotFound } from './pages'
import RequireAuth from './layout/RequireAuth'
import { ConfigProvider, theme } from 'antd';
import { useSelector } from 'react-redux';
import BreadCrumbElm from './layout/BreadCrumbElm';


const App = () => {

    const lightTheme = useSelector((state) => state.storageReducer.lightTheme);
    const newTheme = lightTheme ? theme.defaultAlgorithm : theme.darkAlgorithm;

    const {
        token: { colorText, boxShadow }
    } = theme.useToken();


    const themeColors = useMemo(() => ({
        // colorLink: "rgba(2, 150, 2, 1)",
        // colorPrimary: "rgba(200, 15, 20, 1)",
        // colorLink: "rgba(22, 104, 220, 1)",
        // colorPrimary: "rgba(22, 104, 220, 1)",
        colorBgContainer: lightTheme ? "rgba(255, 255, 255, 1)" : 'rgba(20, 20, 20, 1)',
        colorBgLayout: lightTheme ? "rgba(245, 245, 245, 1)" : 'rgba(8, 8, 8, 1)',
    }), [lightTheme]);


    // Making token colors as global CSS variables
    useEffect(() => {
        Object.entries(themeColors).forEach(([key, value]) => {
            const rgbOnly = value.match(/\d+, \d+, \d+/)[0]; // Extracts only RGB number part
            document.documentElement.style.setProperty(`--${key}`, rgbOnly);
        });
    }, [themeColors]);

    useEffect(() => {
        const scrollbarTrackColor = lightTheme ? '#f1f1f1' : '#1a1a1a';
        const scrollbarThumbColor = lightTheme ? '#c1c1c1' : '#3a3a3a';

        document.documentElement.style.setProperty('--scrollbar-track-color', scrollbarTrackColor);
        document.documentElement.style.setProperty('--scrollbar-thumb-color', scrollbarThumbColor);

        document.body.style.backgroundColor = lightTheme ? '#FAFAFA' : '#080808';
    }, [lightTheme]);

    return (
        <ConfigProvider
            theme={{
                algorithm: newTheme,
                token: {
                    boxShadow: lightTheme
                        ? boxShadow
                        : 'rgba(0, 0, 0, 1) 0px -2px 10px',
                    ...themeColors,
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
                            </Route>
                        </Route>
                    </Route>

                </Routes>
            </div>
        </ConfigProvider>
    )
}

export default App