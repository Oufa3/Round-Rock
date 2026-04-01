import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Hero from "./components/Hero/Hero"
import About from "./components/About/About"
import Service from "./components/Service/Service"
import Testymonials from './components/Testymonials/Testymonials'
import ContactUs from './components/ContactUs/ContactUs'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Hero />
      <About/>
      <Service/>
      <Testymonials/>
      <ContactUs/>

    </>
  )
}

export default App
