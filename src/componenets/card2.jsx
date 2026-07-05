import React from 'react'
import dice2 from '../assets/dice2.png'

const card2 = () => {
  return (
     <div>
        <div>
            <img src={dice2} alt="" className='h-[150px]'/>
        </div>
        
        <div className='mb-[5vh] mt-[2vh]'>Click on Dice to roll</div>
      </div>
  )
}

export default card2
