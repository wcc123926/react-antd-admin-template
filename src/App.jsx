import React from 'react'
import Sidebar from './layout/Sidebar'
import { Route, Routes } from 'react-router-dom'
import { ArtistsManage, EventsManage, Home, Login, NotFound, Settings, Support } from './pages'
import RequireAuth from './layout/RequireAuth'
import { ConfigProvider, theme } from 'antd';
import TicketsManage from './pages/TicketsManage/TicketsManage'

const App = () => {
  return (

    <div>
      <ConfigProvider
        theme={{
          // algorithm: theme.darkAlgorithm,
          algorithm: theme.defaultAlgorithm,
        }}
      >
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
              <Route path='/artists-management' element={<ArtistsManage />} />
              <Route path='*' element={<NotFound />} />
            </Route>
          </Route>

        </Routes>
      </ConfigProvider>
    </div>
  )
}

export default App