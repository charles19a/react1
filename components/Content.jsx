import { useState } from "react"

const Content=()=>{


    const [name,setname]=useState("hello")
    
    function handlename(){
        const names=["sam","joy","joe"]
        const int=Math.floor(Math.random()*3)
        setname(names[int])

    }

     
    



    return(  
        <>      <h2>this is new </h2>
      <h3>Learn this is  React by jim {name}</h3>
      <button onClick={handlename}>subscribe</button>
      </>
    )
}

export default Content