import Header from './components/Header'
import Hero from './components/Hero'
import Courses from './components/Courses'
import Team from './components/Team'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-white dark:bg-space-950">
      <Header />
      <main>
        <Hero />
        <Courses />
        <Team />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
