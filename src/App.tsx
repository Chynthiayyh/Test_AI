import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import Projects from './components/Projects'

function App() {
  return (
    <div className="min-h-screen bg-background text-white">
      <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-10 px-6 py-8 sm:px-8">
        <Header />
        <Hero />
        <div className="grid gap-8 xl:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-8">
            <About />
            <Projects />
          </div>
          <div className="space-y-8">
            <Contact />
            <Footer />
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
