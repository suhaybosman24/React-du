import { useState } from "react";

function App (){

  const [isbutton , setisbutton]=useState(true)

  const toggle=()=>{
    setisbutton(!isbutton)
    console.log(isbutton)
  }

  
  return(

  <div>

    <p>the button is {isbutton ? "off" : "on"}</p>
  <button onClick={toggle}> turn {isbutton ?"off" : "on"}</button>
  </div>

  )
}

export default App;