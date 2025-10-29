import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import HomePage from './Pages/HomePage'
import './index.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    
    <div class='font-Roboto '>
    <HomePage/>
    </div>

      
    </>
  )
}

export default App
