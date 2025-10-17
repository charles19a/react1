import { useState } from "react"


const Feedback=({hande})=>{
const [num,setnum]=useState(0)

function play(prev){
 
    setnum((prev)=>{
        return(
            prev+1
         ) 
    }
    )
}

    return(
        <div className="container">
            <div className="card">
                <h1>{num}</h1>
                <p>{setnum}</p>
            </div>
            <button onClick={play}>click</button>
            <button onClick={hande}></button>

        </div>
    )
}
export default Feedback