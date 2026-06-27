import React from 'react'
import { Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import { AppContextProvider } from './context/AppContext'
import Contacts from './pages/Contacts'
import ExpSkills from './pages/ExpSkills'
import Projects from './pages/Projects'

const App = () => {
  return (
    <div>
      <AppContextProvider>
       <HomePage/>
       <Contacts/>
        <ExpSkills/>
        <Projects/>
      </AppContextProvider>
    </div>
  )
}

export default App
