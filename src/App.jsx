import React from 'react'
import Sidebar from './layout/Sidebar'
import { Route, Routes } from 'react-router-dom'
import { ArtistsManage, EventsManage, Home, Login, NotFound, Profile, Settings, Support } from './pages'
import RequireAuth from './layout/RequireAuth'
import { Affix, ConfigProvider, theme } from 'antd';
import TicketsManage from './pages/TicketsManage/TicketsManage'
import { useSelector } from 'react-redux'

const App = () => {

  const lightTheme = useSelector((state) => state.storageReducer.lightTheme);
  const newTheme = lightTheme ? theme.defaultAlgorithm : theme.darkAlgorithm;

  const {
    token: { colorText, boxShadow, colorBgLayout, colorBgContainer, contentBg },
  } = theme.useToken();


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

            <Route element={<RequireAuth />}>
              <Route element={<Sidebar />}>
                <Route path='/' element={<Home />} />
                <Route path='/events-management' element={<EventsManage />} />
                <Route path='/tickets-management' element={<TicketsManage />} />
                <Route path='/mass-notification/options' element={<Home />} />
                <Route path='/support' element={<Support />} />
                <Route path='/settings' element={<Settings />} />
                <Route path='/settings/profile' element={<Profile />} />
                <Route path='/artists-management' element={<ArtistsManage />} />
                <Route path='*' element={<NotFound />} />
              </Route>
            </Route>

          </Routes>
        </div>
      </ConfigProvider>
    </div >
  )
}

export default App