import { useState } from 'react'

import './App.css'
import img1 from '../public/img1.png'
import img2 from '../public/img2.png'
import img3 from '../public/img3.png'
import img4 from '../public/img4.png'
import img5 from '../public/img5.png'
import coin from '../public/coin.png'
import bigcoin from '../public/bigcoin.png'
import hamster from '../public/hamsterr.png'
import chaqmoq from '../public/ch.png'
import Modal from './components/modal/Modal'



function App() {
  const [counter, setCounter] = useState(JSON.parse(localStorage.getItem("counter")));
  const [active, setActive] = useState(false)
  const [ClickUpdate, setClikUpdate] = useState(1)
  const [modal, setModal] = useState(false)

  localStorage.setItem("counter" , JSON.stringify(counter))

  // function updateClickBtn(counter){
  //   if(counter >= 12){
  //     setClikUpdate(2);
  //     setCounter((prev) => prev - 12)
  //   }
  // }


  return (
    <>
      <div className="container">
        <div className="wrapper_header">

        
            <h1 className="nom">
            Hamster Kombat
        </h1>

        <ul className="btn_list">
            <li className="btn_lvl">
                <button  onClick={()=> {
                  setModal(true)
                } } className='bost' >
                    <p className='post1'>Earn per tap</p>
                    <div className="pl">
                        <img src={coin} alt="" />
                        <h6>+12</h6>
                    </div>
                </button>
                {
            modal === true ? <Modal modal={modal} setModal={setModal}  counter={counter} setCounter={setCounter}  setClickUpdate={setClikUpdate}/> : <></>
             }
            </li>

            
            <li className="btn_lvl">
                <button className='bost'>
                    <p className='post2'>Coins to level up</p>
                    <div className="pl">
                        <h6>10 M</h6>
                    </div>
                </button>
            </li>
            <li className="btn_lvl">
                <button className='bost'>
                    <p className='post3'>Profit per hour</p>
                    <div className="pl">
                        <img src={coin} alt="" />
                        <h6>+636</h6>
                    </div>
                </button>
            </li>
        </ul>
        

      </div>


      <div className="wrapper">
        <div className="coins">
        <img src={bigcoin} alt="" />
        <h1>{counter}</h1>
      </div>
      <button className='hamsterBtn' onClick={()=> setCounter((prev) => prev + ClickUpdate)}>
        <img src={hamster} alt="" />
      </button>

      
      
      </div>


      <div className="sectoin_wrapper">
          <div className="quvat">
            <img src={chaqmoq} alt="" />
            <h6>6500 / 6500</h6>
          </div>

          <h2>Boost</h2>
        </div>

        <div className="footer_wrapper">
          <ul className="foter_list">
            <button className="foter_named">
              <img src={img1} alt="" />
              <p>Exchange</p>
            </button>
            <button className="foter_named">
              <img src={img2} alt="" />
              <p>Mine</p>
            </button>
            <button className="foter_named">
              <img src={img3} alt="" />
              <p>Friends</p>
            </button>
            <button className="foter_named">
              <img src={img4} alt="" />
              <p>Earn</p>
            </button>
            <button className="foter_named">
              <img src={img5} alt="" />
              <p>Airdrop</p>
            </button>
          </ul>
        </div>
      </div>

      
    </>
  )
}

export default App
