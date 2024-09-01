import React from 'react'
import Sidebar from './layout/Sidebar'
import { Route, Routes } from 'react-router-dom'
import { EventsManage, Home, NotFound } from './pages'

const App = () => {
  return (
    <div className='text-secondary'>
      <Routes>

        <Route element={<Sidebar />}>
          <Route path='/' element={<Home />} />
          <Route path='/events-management' element={<EventsManage />} />
          <Route path='/tickets-management' element={<Home />} />
          <Route path='/mass-notification/options' element={<Home />} />
          <Route path='/support' element={<Home />} />
          <Route path='/settings' element={<Home />} />
          <Route path='/artists-management' element={<Home />} />
          <Route path='*' element={<NotFound />} />
        </Route>

      </Routes>
    </div>
  )
}

export default App