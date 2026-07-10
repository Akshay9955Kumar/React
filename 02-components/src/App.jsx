// import React from 'react'
// import card from './components/card'

// const App = () => {
//   return (
//     <div>
//       <div className="card">
//         <h1>akshay kumar</h1>
//         <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Necessitatibus, numquam!</p>
//       </div>
//     {card()}

//     </div>
//   )
// }

// export default App




// import React  from 'react'
// import card from './components/card'

// const user = 'akshay kuamr'
// const age = 22


// const app = ()=>{
//   return(
//     <div>
//       <h1>hello guyes i am {user}</h1>
//       <h2>and i am {age} year old</h2>
      
//     </div>
  
//   )
// }
// export default app


import React from 'react'
import Card from './components/card'
import Navbar from './components/Navbar'

const App = () => {
  return (
    <div>
      <Navbar />
      <Navbar />
      <Card /> 
      <Card/>
      <Card/>
    </div>
  )
}

export default App
