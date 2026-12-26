import React from 'react'
import FounderSection from '../components/FounderSection'
import SmallBadge from '../components/SmallBadge'
import ImpactSection from '../components/ImpactSection'
import ContactSection from '../components/ContactSection'
import ECoursesSection from '../components/ECoursesSection'
import WhyKtecSection from '../components/WhyKtecSection'
import StudentGallery from '../components/StudentGallery'
import KtecBrand from '../components/KtecBrand'

const Home = () => {
  return (
    <div>
      <FounderSection/>
      <SmallBadge/>
      <ImpactSection/>
      <ContactSection/>
      <ECoursesSection/>
      <WhyKtecSection/>
      <StudentGallery/>
      <KtecBrand/>
    </div>
  )
}

export default Home
