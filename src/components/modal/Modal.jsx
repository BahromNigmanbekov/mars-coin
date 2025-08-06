import React, { useState } from 'react'
import './modal.css'
import coin from '../../../public/coin.png'
import { IoCloseCircleSharp } from "react-icons/io5";
 function Modal({modal , setModal , counter , setCounter ,setClickUpdate }) {
  
  const [checkBtn1 , setCheckBtn1] = useState(
    JSON.parse(localStorage.getItem("checkBtn1"))
  )

  const [checkBtn2 , setCheckBtn2] = useState(
    JSON.parse(localStorage.getItem("checkBtn2"))
  )

  const [checkBtn3 , setCheckBtn3] = useState(
    JSON.parse(localStorage.getItem("checkBtn3"))
  )

  localStorage.setItem("checkBtn1" , JSON.stringify(checkBtn1))
  localStorage.setItem("checkBtn2" , JSON.stringify(checkBtn2))
  localStorage.setItem("checkBtn3" , JSON.stringify(checkBtn3))


  const handleChack1 = ()=> {
    if(counter >= 100){
      setCounter(prev => prev - 100)
      setClickUpdate(2)
      setCheckBtn1(true)
    }
  }  

   const handleChack2 = ()=> {
    if(counter >= 100){
      setCounter(prev => prev - 200)
      setClickUpdate(4)
      setCheckBtn2(true)
    }
  }  

   const handleChack3 = ()=> {
    if(counter >= 100){
      setCounter(prev => prev - 300)
      setClickUpdate(6)
      setCheckBtn3(true)
    }
  }  

  return (
    <div className='modal'>
     <div className="server">
        <div className="lvlLog">
        <h4>LVL UP</h4>
      <button onClick={()=> setModal(false) }><IoCloseCircleSharp /></button>
        </div>

      <div className="lvlUp">
        <button disabled={checkBtn1} onClick={handleChack1}><div className='lvl_line'>lvl 2 </div> <div className="lvl_coin"><div className="lvl_plus"><p>+2</p><img src={coin} alt="" /></div> <div className="lvl_minus"><p>-100</p><img src={coin} alt="" /></div></div></button>
        <button disabled={checkBtn2} onClick={handleChack2}><div className='lvl_line'>lvl 3 </div> <div className="lvl_coin"><div className="lvl_plus"><p>+4</p><img src={coin} alt="" /></div> <div className="lvl_minus"><p>-200</p><img src={coin} alt="" /></div></div></button>
        <button disabled={checkBtn3} onClick={handleChack3}><div className='lvl_line'>lvl 4 </div> <div className="lvl_coin"><div className="lvl_plus"><p>+6</p><img src={coin} alt="" /></div> <div className="lvl_minus"><p>-600</p><img src={coin} alt="" /></div></div></button>
      </div>
     </div>
    </div>
  )
}

export default Modal
