import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Work from './components/Work'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
    return (
        <div className="app">
            <Navbar />
            <Hero />
            <Work />
            <Skills />
            <Contact />
            <Footer />
        </div>
    )
}

export default App
