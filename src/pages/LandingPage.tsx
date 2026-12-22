import {
  Audience,
  Footer,
  Hero,
  HowItWorks,
  LearningLevels,
  Navbar,
} from '../components/landing'

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <HowItWorks />
        <LearningLevels />
        <Audience />
      </main>
      <Footer />
    </>
  )
}
