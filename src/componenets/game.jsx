import React from 'react'
import Card1 from '../componenets/card1'
import Card2 from '../componenets/card2'
import Card3 from '../componenets/card3'
import Card4 from '../componenets/card4'
import Card5 from '../componenets/card5'
import Card6 from '../componenets/card6'
import Rules from '../componenets/rules'
import { useState } from 'react'

const game = () => {

  const [rand,Setrand] = useState(1)
  const [usernum,Setusernum] = useState(0)
  const [error,Seterror] = useState('');
  const [update,Setupdate] = useState(0)
  const [rules,Setrules] = useState(0)

  const mapping = {
    1: <Card1/>,
    2: <Card2/>,
    3: <Card3/>,
    4: <Card4/>,
    5: <Card5/>,
    6: <Card6/>
  }

  const rule_map = {
    0: '',
    1: <Rules/>
  }

  return (
    <div className='m-[5%] w-full'>
      <header className='flex justify-between'>
        <div className='mt-[-30px]'>
          <div className='text-[100px] font-bold flex justify-center'>{update}</div>
          <div className='text-1xl mt-[-20px]'>Total Score</div>
        </div>

        <div>
          <div className='text-red-800'>{error}</div>
          <div className='flex gap-[20px]'>
            <div className ={` h-[50px] w-[50px] border-2 flex justify-center items-center ${usernum == 1 ? 'bg-black text-white' : 'bg-white text-black'}`} onClick={() => {
              Setusernum(1);
            }}>1</div>
            <div className ={` h-[50px] w-[50px] border-2 flex justify-center items-center ${usernum == 2 ? 'bg-black text-white' : 'bg-white text-black'}`} onClick={() => {
              Setusernum(2);
            }}>2</div>
            <div className ={` h-[50px] w-[50px] border-2 flex justify-center items-center ${usernum == 3 ? 'bg-black text-white' : 'bg-white text-black'}`} onClick={() => {
              Setusernum(3);
            }}>3</div>
            <div className ={` h-[50px] w-[50px] border-2 flex justify-center items-center ${usernum == 4 ? 'bg-black text-white' : 'bg-white text-black'}`} onClick={() => {
              Setusernum(4);
            }}>4</div>
            <div className ={` h-[50px] w-[50px] border-2 flex justify-center items-center ${usernum == 5 ? 'bg-black text-white' : 'bg-white text-black'}`} onClick={() => {
              Setusernum(5);
            }}>5</div>
            <div className ={` h-[50px] w-[50px] border-2 flex justify-center items-center ${usernum == 6 ? 'bg-black text-white' : 'bg-white text-black'}`} onClick={() => {
              Setusernum(6);
            }}>6</div>
          </div>
          <div className='flex justify-end mt-[10px] font-bold'>Select Number</div>
        </div>
      </header>
       
       <div className=' flex flex-col items-center justify-center pt-[15vh]'>
            <div onClick={()=>{
                  if(usernum == 0){
                    Seterror("Please Select a valid Number")
                  }else{
                    Seterror('')
                    const num = Math.floor(Math.random()*6) + 1;
                    Setrand(num);
                    if(num == usernum){
                      Setupdate(update+usernum)
                    }else{
                      Setupdate(update-2)
                    }
                  }
              }}>
          {mapping[rand]}
        </div>

          <button className='p-[7px] mb-[2vh] border-2 w-[13vw] rounded-[5px]' onClick={() => {
            Setupdate(0)
          }}> Reset Score</button>
          <button className='p-[7px] border-2 rounded-[5px] w-[13vw] bg-black text-white' onClick={() => {
              if(rules == 0){
                Setrules(1)
              }else{
                Setrules(0)
              }
           }
          }>Show Rules</button>
          
          <div className='mt-[20px] bg-red-200 p-[12px] rounded-2xl'>
            {rule_map[rules]}
          </div>
      
       </div>
       
     
    </div>
  )
}

export default game
