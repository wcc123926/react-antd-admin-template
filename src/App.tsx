import React, { Suspense, useEffect, useMemo } from 'react';
import { Route, Routes } from 'react-router-dom'
import { ConfigProvider, FloatButton, theme } from 'antd';
import { useAppSelector } from './redux/store';
import { SettingOutlined } from '@ant-design/icons';

import SuspenseLoading from './components/Loading/SuspenseLoading';
import RequireAuth from './layout/RequireAuth';
import ResponsiveNav from './layout/ResponsiveNav';
import HeaderComp from './layout/HeaderComp';
import GapComp from './layout/GapComp';
import AuthWrapper from './layout/AuthWrapper';
import { FloatTheme } from './components/FloatButtonElm/FloatButtonElm';

const Login = React.lazy(() => import('./pages/Auth/Login/Login'));
const Home = React.lazy(() => import('./pages/Dashboard/Home'));
const Register = React.lazy(() => import('./pages/Auth/Register'));
const NotFound = React.lazy(() => import('./pages/NotFound'));

const App = () => {

  const lightTheme = useAppSelector((state) => state.storageSlice.lightTheme);
  const newTheme = lightTheme ? theme.defaultAlgorithm : theme.darkAlgorithm;

  const {
    token: { colorText }
  } = theme.useToken();

  const themeColors: Record<string, string> = useMemo(() => ({
    colorLink: "rgba(22, 104, 220, 1)",
    colorPrimary: "rgba(22, 104, 220, 1)",
    colorBgLayout: lightTheme ? "rgba(245, 245, 245, 1)" : 'rgba(8, 8, 8, 1)',
    colorBgContainer: lightTheme ? "rgba(255, 255, 255, 1)" : 'rgba(20, 20, 20, 1)'
  }), [lightTheme]);

  // Making token colors as global CSS variables
  useEffect(() => {
    Object.entries(themeColors).forEach(([key, value]) => {
      document.documentElement.style.setProperty(`--${key}`, value);
    });
  }, [themeColors]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', !lightTheme);
    document.body.style.backgroundColor = lightTheme ? '#F5F5F5' : '#080808';
  }, [lightTheme]);

  return (
    <>
      <ConfigProvider
        theme={{
          algorithm: newTheme,
          token: {
            ...themeColors,
          }
        }}
      >
        <div className={`min-h-screen`} style={{ color: colorText, }}>
          <FloatButton.Group
            trigger="hover"
            type="primary"
            style={{ insetInlineEnd: 24 }}
            icon={<SettingOutlined />}
          >
            <FloatTheme />
          </FloatButton.Group>

          <Suspense fallback={<SuspenseLoading className='h-screen' />}>
            <Routes>

              <Route element={<AuthWrapper />}>
                <Route path='/auth/register' element={<Register />} />
                <Route path='/auth/login' element={<Login />} />
              </Route>

              <Route element={<RequireAuth />}>
                <Route element={<ResponsiveNav />}>
                  <Route element={<HeaderComp />}>

                    <Route element={<GapComp />}>
                      <Route path='/' element={<Home />} />
                    </Route>

                  </Route>
                </Route>
              </Route>
              <Route path='*' element={<NotFound />} />

            </Routes>
          </Suspense>

        </div>
      </ConfigProvider>
    </ >
  )
}

export default App