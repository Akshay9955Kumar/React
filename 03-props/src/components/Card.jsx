import React from 'react'

const Card = (props) => { 
  console.log(props.user , props.age , props.img);
  return (
    <div className="card">
        <img src={props.img}></img>
        <h1> {props.user} : age {props.age} </h1>
        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Officia, itaque?</p>
        <button>view profile</button>
      </div>


  )
}

export default Card
