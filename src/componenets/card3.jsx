import React from 'react'
import dice3 from '../assets/dice3.png'

const card3 = () => {
  return (
     <div>
        <div>
            <img src={dice3} alt="" className='h-[150px]'/>
        </div>
        
        <div className='mb-[5vh] mt-[2vh]'>Click on Dice to roll</div>

      </div>
  )
}

export default card3
