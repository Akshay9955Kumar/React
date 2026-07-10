// import React from 'react'
// import { useState } from 'react';

// const App = () => {
//   let [todolist, setTodolist] = useState([])
//   let saveToDoList = (event) => {

//     let toname = event.target.toname.value;

//     if (!todolist.includes(toname)) {
//       let finalDolist = [...todolist, toname]
//       setTodolist(finalDolist)
//     }
//     else {
//       alert("ToDo name allredy exists...")
//     }

//     event.preventDefault();
//   }


//   let List = todolist.map((value, index) => {
//     return (
//       <ToDoListItems value={value} key={index} indexNumber={index}
//         todolist={todolist}
//         setTodolist={setTodolist}

//       />
//     )


//   })
//   return (
//     <div>
//       <h1>ToDo List</h1>
//       <form onSubmit={saveToDoList}>
//         <input type='text' name='toname' /> <button>Save</button>
//       </form>

//       <div className="outerDive">
//         <ul >
//           {List}

//         </ul>
//       </div>

//     </div>
//   )
// }

// export default App;


// function ToDoListItems({ value, indexNumber, todolist, setTodolist }) {
//   let [status, setStatus] = useState(false)
//   let deleteRow = () => {
//     let finalData = todolist.filter((v, i) => i != indexNumber)
//     setTodolist(finalData)
//   }

//   let checkStatus = () => {
//     setStatus(!status)
//   }


//   return (
//     <li className={(status) ? 'completetodo' : ''} onClick={checkStatus}> {indexNumber + 1} {value}  <span onClick={deleteRow}> &times; </span></li>
//   )
// }
