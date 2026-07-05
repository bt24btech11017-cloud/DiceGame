import React from 'react'
import dice5 from '../assets/dice5.png'

const card5 = () => {
  return (
     <div>
        <div>
            <img src={dice5} alt="" className='h-[150px]'/>
        </div>
        
        <div className='mb-[5vh] mt-[2vh]'>Click on Dice to roll</div>
      </div>
  )
}

export default card5
