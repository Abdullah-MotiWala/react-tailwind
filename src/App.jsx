import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Navbar from './component/navbar'
import Card from './component/card'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     
   <Navbar/>
   <Card/>
    </>
  )
}

export default App
