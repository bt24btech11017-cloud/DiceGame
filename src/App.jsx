import React from 'react'
import dice from './assets/dices.png'
import {Routes,Route} from 'react-router-dom'
import Game from './componenets/game'
import Home from './componenets/home'

const App = () => {
  return (
    <div className='h-full flex'>
      <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/game' element={<Game/>}></Route>
      </Routes>
    </div>
  )
}

export default App
