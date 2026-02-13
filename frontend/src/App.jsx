import React from 'react'
import { Outlet } from 'react-router-dom'
import Navber from './components/Navber'

const App = () => {
  return (
    <>
    <Navber />
      <Outlet />
    </>
  )
}

export default App
