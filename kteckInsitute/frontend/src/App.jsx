import React from 'react'
import Header from './shared/ui/components/Header'
import Section1 from './shared/ui/components/Section1'
import FounderSection from './shared/ui/components/FounderSection'
import SmallBadge from './shared/ui/components/SmallBadge'
import ImpactSection from './shared/ui/components/ImpactSection'
import ContactSection from './shared/ui/components/ContactSection'
import ECoursesSection from './shared/ui/components/ECoursesSection'
import WhyKtecSection from './shared/ui/components/WhyKtecSection'
import StudentGallery from './shared/ui/components/StudentGallery'
import KtecBrand from './shared/ui/components/KtecBrand'
import Footer from './shared/ui/components/Footer'

const App = () => {
  return (
    <div>
    <Header/>
  <FounderSection/>
  <SmallBadge/>
  <ImpactSection/>
  <ContactSection/>
  <ECoursesSection/>
  <WhyKtecSection/>
  <StudentGallery/>
  <KtecBrand/>
  <Footer/>
    </div>
  )
}

export default App
