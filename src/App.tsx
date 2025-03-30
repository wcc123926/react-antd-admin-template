import { Route, Routes } from 'react-router-dom'
import { ConfigProvider, theme } from 'antd';
import { Suspense, useEffect, useMemo } from 'react';
import { useAppSelector } from './redux/store';

import RequireAuth from './layout/RequireAuth';
import ResponsiveNav from './layout/ResponsiveNav';
import HeaderComp from './layout/HeaderComp';
import SuspenseLoading from './components/Loading/SuspenseLoading';
import NotFound from './pages/NotFound';
import Home from './pages/Dashboard/Home';
import GapComp from './layout/GapComp';


const App = () => {

  const lightTheme = useAppSelector((state) => state.storageSlice.lightTheme);
  const newTheme = lightTheme ? theme.defaultAlgorithm : theme.darkAlgorithm;

  const {
    token: { colorText }
  } = theme.useToken();

  const themeColors: Record<string, string> = useMemo(() => ({
    // colorLink: "rgba(2, 150, 0, 1)",
    // colorPrimary: "rgba(2, 150, 0, 1)",
    colorLink: "rgba(22, 104, 220, 1)",
    colorPrimary: "rgba(22, 104, 220, 1)",
    colorBgContainer: lightTheme ? "rgba(255, 255, 255, 1)" : 'rgba(20, 20, 20, 1)',
    colorBgLayout: lightTheme ? "rgba(245, 245, 245, 1)" : 'rgba(8, 8, 8, 1)',
  }), [lightTheme]);

  // Making token colors as global CSS variables
  useEffect(() => {
    Object.entries(themeColors).forEach(([key, value]) => {
      const rgbOnly = value.match(/\d+, \d+, \d+/)![0]; // Extracts only RGB number part
      document.documentElement.style.setProperty(`--${key}`, rgbOnly);
    });
  }, [themeColors]);

  useEffect(() => {
    const scrollbarTrackColor = lightTheme ? '#f1f1f1' : '#1a1a1a';
    const scrollbarThumbColor = lightTheme ? '#c1c1c1' : '#3a3a3a';

    document.documentElement.style.setProperty('--scrollbar-track-color', scrollbarTrackColor);
    document.documentElement.style.setProperty('--scrollbar-thumb-color', scrollbarThumbColor);
    document.documentElement.setAttribute(
      "data-color-scheme",
      lightTheme ? "dark" : "light"
    );
    document.body.style.backgroundColor = lightTheme ? '#FAFAFA' : '#080808';
  }, [lightTheme]);

  return (
    <>
      <ConfigProvider
        theme={{
          algorithm: newTheme,
          token: {
            // ...themeColors,
          }
        }}
      >
        <div className='min-h-screen' style={{
          color: colorText,
        }}>

          <Suspense fallback={<SuspenseLoading />}>
            <Routes>
              <Route element={<RequireAuth />}>
                <Route element={<ResponsiveNav />}>
                  <Route element={<HeaderComp />}>

                    <Route element={<GapComp />}>
                      <Route path='/' element={<Home />} />
                      <Route path='*' element={<NotFound />} />
                    </Route>

                  </Route>
                </Route>
              </Route>

            </Routes>
          </Suspense>

        </div>
      </ConfigProvider>
    </ >
  )
}

export default App