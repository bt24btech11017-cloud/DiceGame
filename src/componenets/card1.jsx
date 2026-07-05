import React from 'react'
import dice1 from '../assets/dice1.png'

const card1 = () => {
  return (
     <div>
        <div>
            <img src={dice1} alt="" className='h-[150px]'/>
        </div>
        
        <div className='mb-[5vh] mt-[2vh]'>Click on Dice to roll</div>
      </div>
  )
}

export default card1
