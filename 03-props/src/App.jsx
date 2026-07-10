import React from 'react'
import Card from './components/card'

const App = () => {
  return (
    <div className='parent'>
      {/* <div className="card">
        <img src='https://plus.unsplash.com/premium_photo-1762560039194-ddc15f00b18e?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDN8Q0R3dXdYSkFiRXd8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=60&w=800'></img>
        <h1>Akshay kumar </h1>
        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Officia, itaque?</p>
        <button>view profile</button>
      </div> 
       <div className="card">
        <img src='https://plus.unsplash.com/premium_photo-1762560039194-ddc15f00b18e?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDN8Q0R3dXdYSkFiRXd8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=60&w=800'></img>
        <h1>Akshay kumar </h1>
        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Officia, itaque?</p>
        <button>view profile</button>
      </div>
      <div className="card">
        <img src='https://plus.unsplash.com/premium_photo-1762560039194-ddc15f00b18e?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDN8Q0R3dXdYSkFiRXd8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=60&w=800'></img>
        <h1>Akshay kumar </h1>
        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Officia, itaque?</p>
        <button>view profile</button>
      </div>
      <div className="card">
        <img src='https://plus.unsplash.com/premium_photo-1762560039194-ddc15f00b18e?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDN8Q0R3dXdYSkFiRXd8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=60&w=800'></img>
        <h1>Akshay kumar </h1>
        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Officia, itaque?</p>
        <button>view profile</button>
      </div>  */}

      
      <Card user = 'Anshu' age = {18}  img= 'https://images.unsplash.com/photo-1762595889811-b38d74945136?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDF8Q0R3dXdYSkFiRXd8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=60&w=1200'     />

      <Card user = 'Harshit' age = {20} img='https://images.unsplash.com/photo-1762715461167-69eaae9758d6?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDEyfE04alZiTGJUUndzfHxlbnwwfHx8fHw%3D&auto=format&fit=crop&q=60&w=900'/>
      <Card user = 'Akshay' age = {20} img='https://images.unsplash.com/photo-1753847726685-6af24062aa9e?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDUwfENEd3V3WEpBYkV3fHxlbnwwfHx8fHw%3D&auto=format&fit=crop&q=60&w=900'/>
      <Card/>





    </div>
  )
}

export default App



