// import React, { useActionState, useState } from 'react'

// const App = () => {

//    const [num , setNum ] = useState("akshay");
//    const[ username , setusername ] = useState('anshu')

//    function changeNum(){
//     setNum("harshit");
//     setusername("akshay")
//    }

//   return (
//     <div>
//        <h1> Value of a is {num} <br/> value of user is {username} </h1>
//        <button onClick={changeNum}>Click</button>
//     </div>
//   )
// }

// export default App


import React, { useState } from 'react'

const App = () => {
    const[num , setNum] = useState(0);

    function increasenum(){
       setNum(num+1)
    }

    function decrease(){
     setNum(num-1)
    }
    function increse(){
     setNum(num+5)
    }

  return (
    <div>
      <h1>{num}</h1>
      <button onClick={increasenum}>increase</button>
      <button onClick={ decrease}>decrease</button>
       <button onClick={increse}>increase by 5</button>
    </div>
  )
}

export default App

