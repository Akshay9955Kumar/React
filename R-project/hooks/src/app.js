
import React, {useRef}  from "react";

const App =()=> {
    const inputEle = useRef()
    const handleClick =()=>{
        console.log("Function Run");
    };
    return(
        <div>
            <input type='text' ref={inputEle}></input>
            <button onClick={handleClick}>Click Here</button>
        </div>
    );
}

export default App;
