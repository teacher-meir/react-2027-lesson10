import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import RecipesList from './features/recipes/RecipesList'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <RecipesList></RecipesList>
    </>
  )
}

export default App
