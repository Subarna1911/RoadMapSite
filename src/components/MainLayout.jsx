import React from 'react'
import Banner from '../components/Banner'
import AwardSection from '../components/AwardSection'
import Earn from '../components/Earn'
import TabSection from '../components/TabSection'
import Carasoul from '../components/Carasoul'

const MainLayout = () => {
  return (
    <div className="min-h-screen">
      <Banner/>
      <AwardSection/>
      <Earn/>
      <TabSection/>
      <Carasoul />
    </div>
  )
}

export default MainLayout
