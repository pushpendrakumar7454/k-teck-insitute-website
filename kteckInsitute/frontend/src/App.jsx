import React from 'react'
import Header from './shared/ui/components/Header'
import Section1 from './shared/ui/components/Section1'
import FounderSection from './shared/ui/components/FounderSection'
import SmallBadge from './shared/ui/components/SmallBadge'
import ImpactSection from './shared/ui/components/ImpactSection'
import ContactSection from './shared/ui/components/ContactSection'

const App = () => {
  return (
    <div>
    <Header/>
  <FounderSection/>
  <SmallBadge/>
  <ImpactSection/>
  <ContactSection/>
    </div>
  )
}

export default App
