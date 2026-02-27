import React from 'react'
import Banner from '../components/Banner'
import AwardSection from '../components/AwardSection'
import Earn from '../components/Earn'
import TabSection from '../components/TabSection'
import Carasoul from '../components/Carasoul'
import Internships from '../components/Internships'
import Quiz from '../components/Quiz'
import Accordian from '../components/Accordian'

const MainLayout = () => {
  return (
    <div className="min-h-screen">
      <Banner/>
      <AwardSection/>
      <Earn/>
      <TabSection/>
      <Carasoul />
      <Internships/>
      <Quiz/>
      <Accordian/>
    
    </div>
  )
}

export default MainLayout
