import React from 'react'
import dice6 from '../assets/dice6.png'

const card6 = () => {
  return (
     <div>
        <div>
            <img src={dice6} alt="" className='h-[150px]'/>
        </div>
        
        <div className='mb-[5vh] mt-[2vh]'>Click on Dice to roll</div>
      </div>
  )
}

export default card6
