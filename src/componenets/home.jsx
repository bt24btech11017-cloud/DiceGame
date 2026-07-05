import React from 'react'
import dice from '../assets/dices.png'
import { Link } from 'react-router-dom'

const home = () => {
  return (
    <div className='flex m-[8%] '>
      <img src= {dice} alt="" className=' w-[50%] object-cover mr-[10%]'/>
      <div className='flex flex-col justify-center'>
        <div className='text-[80px] font-bold'>DICE GAME</div>
        <div className='flex justify-end'>
           <Link to='/game'><button className='bg-black text-white w-[150px] p-[5px] rounded-[5px]'>PLAY NOW</button></Link>
        </div>
      </div>
    </div>
  )
}

export default home
