import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import './styles/cv.css'
import Cv from './components/Cv'
import CvG from './components/CvG'
import { cvData } from './data/cvData'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Computer Engineer / Fullstack Developer • Java / SpringBoot / Angular / ReactJS</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Add new feature: Click on the Vite and React logos to learn more
        </p>
      </div>
      {/* <Cv /> */}
      <CvG {...cvData} />
    </>
  )
}

export default App
