import Header from './components/layout/Header'
import SecondaryNav from './components/layout/SecondaryNav'
import Hero from './components/sections/Hero'
import CloudServices from './components/sections/CloudServices'
import WhyChooseUs from './components/sections/WhyChooseUs'
import Infrastructure from './components/sections/Infrastructure'
import AIInfrastructure from './components/sections/AIInfrastructure'
import Testimonials from './components/sections/Testimonials'
import Automation from './components/sections/Automation'
import ProductDevelopment from './components/sections/ProductDevelopment'
import About from './components/sections/About'
import Contact from './components/sections/Contact'
import Footer from './components/layout/Footer'

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <Hero />
        <SecondaryNav />
        <CloudServices />
        <WhyChooseUs />
        <Infrastructure />
        <AIInfrastructure />
        <Testimonials />
        <Automation />
        <ProductDevelopment />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
