import React from 'react'
import Banner from '../components/Banner'
import AwardSection from '../components/AwardSection'
import Earn from '../components/Earn'

const MainLayout = () => {
  return (
    <div className="min-h-screen">
      <Banner/>
      <AwardSection/>
      <Earn/>

    </div>
  )
}

export default MainLayout
