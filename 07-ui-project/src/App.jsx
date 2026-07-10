import React from 'react'
import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'


const App = () => {
  const users = [
    {
      img:'https://images.unsplash.com/photo-1507207611509-ec012433ff52?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NjR8fHdvcmtpbmd8ZW58MHx8MHx8fDA%3D',
      intro:'',
      color:'royalblue'
      ,
      tag:'Average'
    },



    { img:'https://images.unsplash.com/photo-1507206130118-b5907f817163?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8d29ya2luZ3xlbnwwfHwwfHx8MA%3D%3D' , 
       intro:'' , 
       color:'lightseagreen',
        tag:'Satisfied'      
       },
    {
      img:'https://images.unsplash.com/photo-1521898284481-a5ec348cb555?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHdvcmtpbmd8ZW58MHx8MHx8fDA%3D' , 
       intro:'' , 
        color:'orange',
        tag:'Satisfied'  
    },
    {
      img:'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fHdvcmtpbmd8ZW58MHx8MHx8fDA%3D' , 
       intro:'' , 
        color:'pink',
        tag:' Underanked '  
    },
     {
      img:'https://images.unsplash.com/photo-1579389083046-e3df9c2b3325?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fHdvcmtpbmd8ZW58MHx8MHx8fDA%3D' , 
       intro:'' , 
        color:'royalblue',
        tag:' Underanked '  
    }


  ]
  return (
    <div >
      <Section1  users={users} />
      <Section2/>
      
    </div>
  )
}

export default App
