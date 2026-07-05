import React from 'react'
import dice4 from '../assets/dice4.png'

const card4 = () => {
  return (
     <div>
        <div>
            <img src={dice4} alt="" className='h-[150px]'/>
        </div>
        
        <div className='mb-[5vh] mt-[2vh]'>Click on Dice to roll</div>
      </div>
  )
}

export default card4
