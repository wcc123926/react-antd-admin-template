import React, { Suspense, useEffect, useMemo } from 'react';
import { Route, Routes } from 'react-router-dom'
import { ConfigProvider, FloatButton, theme, App as AntApp } from 'antd';
import { useAppSelector } from './redux/store';
import { SettingOutlined } from '@ant-design/icons';
import { useDispatch } from 'react-redux';
import { toggleSettingsDrawer } from './redux/slices/tempSlice';
import MessageProviderContent from './context/MessageContext';

import InitialSusLoading from './components/Loading/InitialSusLoading';

const RequireAuth = React.lazy(() => import('./layout/RequireAuth'));
const ResponsiveNav = React.lazy(() => import('./layout/ResponsiveNav'));
const HeaderComp = React.lazy(() => import('./layout/HeaderComp'));
const GapComp = React.lazy(() => import('./layout/GapComp'));
const AuthWrapper = React.lazy(() => import('./layout/AuthWrapper'));

const Mail = React.lazy(() => import('./pages/Mail/Mail'));
const FormPg = React.lazy(() => import('./pages/FormPages/FormPg'));


const SettingDrawer = React.lazy(() => import('./components/Drawer/SettingDrawer'));
const TablesPg = React.lazy(() => import('./pages/TablePages/TablesPg'));
const Login = React.lazy(() => import('./pages/Auth/Login/Login'));
const Home = React.lazy(() => import('./pages/Dashboard/Home'));
const Register = React.lazy(() => import('./pages/Auth/Register'));
const NotFound = React.lazy(() => import('./pages/NotFound'));

const App = () => {

  const dispatch = useDispatch();
  const lightTheme = useAppSelector((state) => state.themeSlice.lightTheme);
  const primaryColor = useAppSelector((state) => state.themeSlice.primaryColor);
  const bgImg = useAppSelector((state) => state.themeSlice.bgImg);
  const borderRadius = useAppSelector((state) => state.themeSlice.borderRadius);
  const compactMode = useAppSelector((state) => state.themeSlice.compactMode);
  const alpha = useAppSelector((state) => state.themeSlice.alpha);

  const newTheme = lightTheme ?
    compactMode ? [theme.defaultAlgorithm, theme.compactAlgorithm] : [theme.defaultAlgorithm]
    : compactMode ? [theme.darkAlgorithm, theme.compactAlgorithm] : [theme.darkAlgorithm];

  const {
    token: { colorText }
  } = theme.useToken();

  const themeColors: Record<string, string> = useMemo(() => ({
    colorLink: primaryColor,
    colorPrimary: primaryColor,
    colorBgLayout: lightTheme ? `rgba(245, 245, 245, ${alpha})` : `rgba(8, 8, 8, ${alpha})`,
    colorBgContainer: lightTheme ? "rgba(255, 255, 255, 1)" : 'rgba(20, 20, 20, 1)'
  }), [lightTheme, primaryColor, alpha]);

  useEffect(() => {
    Object.entries(themeColors).forEach(([key, value]) => {
      document.documentElement.style.setProperty(`--${key}`, value);
    });
  }, [themeColors]);

  useEffect(() => {
    document.documentElement.style.setProperty('--borderRadiusAnt', `${borderRadius}px`);
  }, [borderRadius]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', !lightTheme);
  }, [lightTheme]);

  const handleOpenSettingsDrawer = () => {
    dispatch(toggleSettingsDrawer(true))
  };

  return (
    <>
      <ConfigProvider
        theme={{
          algorithm: newTheme,
          token: {
            ...themeColors,
            borderRadius: borderRadius,
          }
        }}
      >
        <AntApp>
          <MessageProviderContent>
            <div className={bgImg && `bg-image-before ${bgImg}`}></div>

            <div className={`min-h-screen`}
              style={{
                color: colorText,
              }}
            >
              <FloatButton
                onClick={handleOpenSettingsDrawer}
                type="primary"
                style={{ insetInlineEnd: 24 }}
                icon={<SettingOutlined />}
              />

              <Suspense fallback={<></>}>
                <SettingDrawer />
              </Suspense>

              <Suspense fallback={<InitialSusLoading className='h-screen' />}>
                <Routes>

                  <Route path='*' element={<NotFound />} />
                  <Route element={<AuthWrapper />}>
                    <Route path='/auth/register' element={<Register />} />
                    <Route path='/auth/login' element={<Login />} />
                  </Route>

                  <Route element={<RequireAuth />}>
                    <Route element={<ResponsiveNav />}>

                      <Route path='/applications/mail' element={<Mail />} />

                      <Route element={<GapComp />}>
                        <Route element={<HeaderComp />}>
                          <Route path='/' element={<Home />} />

                          <Route path='/pages/table' element={<TablesPg />} />
                          <Route path='/pages/forms' element={<FormPg />} />

                        </Route>
                      </Route>
                    </Route>
                  </Route>

                </Routes>
              </Suspense>

            </div>

          </MessageProviderContent>
        </AntApp>
      </ConfigProvider>
    </ >
  )
}

export default App;

/**
 * 
 * a theme is composed from three variables;
 *  - primary color (jelly, blossom comes with their own background image)
 *  - border radius
 *  - compact/default algorithm
 * 
 * correction. there are two types of theme;
 * a dark theme is comprised of only:
 *  - primary color (WITHOUT BACKGROUND)
 *  - border radius
 *  - compact/default algorithm
 * 
 * any theme other than dark theme allows primary color to have custom background image.
 * so a state to check if dark theme or light theme is active.
 * if dark theme, primary color will only change the primary color.
 * if !darkTheme, primary color will also change the background image.
 * 
 * *************************************************************************************************
 * theme selectors: System, light, dark, jelly, blossom, more...
 * two pointers in local storage.
 * if system selected, delete both pointer.
 * if light selected, 
 *  - lightTheme = true; customTheme = "light" | "jelly" | "blossom"
 *  - lightTheme = false; delete customTheme
 * 
 * desgin
 * theme selectors:
 *  1_System, 2_light, 3_dark, 4_jelly, 5_blossom
 *  
 *  primary: forEach color => lightTheme ? {primaryColor = selected, bg=img} : {primaryColor = selected};
 * 
 * so what is a theme?
 *   A pre-selected designs among three variables.
 *  if user custom changes even one the variables, it's now a custom theme.
 * allow user to save custom theme?
 * 
 * theme keys 
 * theme = {
 *    lightMode: boolean;
 *    bgImg: lightMode ? src : null;
 *    primaryColor: "1" | "2", "3" | "colorSelector";
 *    borderRadius: range(0 - 20)px;
 *    compact: boolean;
 * }
 *  // where src = null;
 * if (primaryColor === "1"){src === "img1"}
 * else if (primaryColor === "2"){src === "img2"}
 * else if (primaryColor === "3"){src === "img3"}
 * 
 * NEW FINDING. NEW APPORACH.
 * BG IMAGE WILL BE APPLIED EVEN IN DARK MODE. WE CREATE A NEW SLIDER FOR ALPHA VALUE INSTEAD.
 * 
 * 
 * new sliders;
 * 
 * dark / light theme
 * primary colors. preset colors comes with bgImg
 * alpha values for the background.
 * 
 * ************************************
 * 
 * when theme is selected, a predefined values are applied.
 * when any custom changes are made.a theme called custom gets selected.
 * 
 * 
 * NEW OBJECTIVE:
 *   - allow custom bg image
 *   - siwtch to activate/deactivate bgImg; 
 *      - in preset, new property with true value if bgImg is present;
 *   - blur slider 0 to 100 px
 * 
 */