import React from 'react'
import Header from '../../shared/ui/components/Header'
import { Outlet } from 'react-router'
import Footer from '../../shared/ui/components/Footer'
const layout = () => {
  return (
    <div>
      <Header/>
      <Outlet/>
      <Footer/>
    </div>
  )
}

export default layout
