import React, { useState } from 'react'
import btnModule from './Button.module.css'
import './app.css';
import { question } from './components/export const question';




const App = () => {
  let [status, setstatus] = useState(false)
  let [pstatus, setPstatus] = useState(false)

  let [menuStatus, setmenuStatus] = useState(false)




  let [count, setcount] = useState(44)
  let [pshow, setPshow] = useState(false)
  let template = '';
  if (pshow) {
    template = <>
      <button onClick={() => setPshow(!pshow)}>hide</button>
      <p>welcome to react project</p>
    </>
  }
  else {
    template = <button onClick={() => setPshow(!pshow)}>show</button>
  }

  //let n=19;
  let displayData = () => {
    setcount(count + 1)
    // n=n+1;
    //console.log(n)
    // alert("wlocome ")
  }
  let addData = (a, b) => {
    console.log(a + b);
  }

  let [modalstatus, setModalstatus]=  useState(true)


  let[showAns,setshoAns] = useState()

  return (




    <div>


       <div>
        <h1>Frequently Asked Questions (FAQs)</h1>
        <div className='faqouter'>
           {
           question.map((faqItems,i)=>{
            return(<div className='faqItems'>
               <h2>{faqItems.question}</h2>
               <p>{faqItems.answer}</p>
            </div>
            )
           })}



          <div className='faqItems'>
            <h2>1. What is the center of an atom called?</h2>
            <p>Answer: Nucleus</p>
          </div>
          
             <div className="faqItems">
              <h2>2. What is the main gas that humans exhale?</h2>
              <p>Answer: Carbon dioxide</p>
             </div>


               <div className="faqItems">
              <h2>3. What do you call an animal that eats only plants?</h2>
              <p>Answer: Herbivore</p>
             </div>

               <div className="faqItems">
              <h2>4. What part of the human body contains the most bones?</h2>
              <p>Answer: Hands</p>
             </div>

               <div className="faqItems">
              <h2>5. What is the largest land animal?</h2>
              <p>Answer: African elephant</p>
             </div>
          


        </div>
       </div>








        <div className='en' onClick={()=> setModalstatus(!modalstatus)}>Enquire now</div>

       <div  onClick={()=>setModalstatus(!modalstatus)} className={`modalOverlay  ${modalstatus? 'modalShow' : '' }`}></div>
      <div  className={`modalDiv  ${modalstatus? 'showmodaldiv' : '' }`}>

       

        
        <h3>Enquiry now <span onClick={()=>setModalstatus (false)}>&times;</span></h3></div>


     
      <button className='micon' onClick={() => setmenuStatus(!menuStatus)}>
        {
          menuStatus ?
            <span>&times;</span>
            :
            <span>&#9776;</span>
        }
      </button>
      <div className={`Menu ${menuStatus ? 'activeMenu' : ''}`} >
        <ul>
          <li>Home</li>
          <li>About</li>
          <li>Course</li>
          <li>Gallery</li>
          <li>Contact</li>

        </ul>
      </div>



      <input type={pstatus ? 'text' : 'password'} />
      <button onClick={() => setPstatus(!pstatus)}>{pstatus ? 'hide' : 'show'}</button>




      <div>
        <button className={btnModule.error}>
          error
        </button>

        <button className={btnModule.warning}>
          warning
        </button>



        <button onClick={() => setstatus(!status)}>showwww</button>
        {
          (status) ? <p className='para'>anshu</p>
            :
            'akshay'
        }
      </div>




      <div> {template}</div>





      {count}

      <button onClick={() => addData(27, 53)}> add</button>
      <button onClick={displayData}>Save</button>
    </div>
  )
}

export default App
