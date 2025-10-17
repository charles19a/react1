
import './App.css'
import Course from './components/Course';
import Headers from './components/First';
import Welcome from './components/Welcome';
import Feedback from './components/Feedback';
import Fedback from './components/Fedback'
import { useState } from 'react';
import Content from './components/Content';

function App() {

var  n=8;
var  m=9;
const num=[2,4,8,,56,45,10]
const users=false
const candi=false

const [fedback,setfedback]=useState([
  {
    id:1,
    text:"this is a sample text data1"
  },
  {
    id:2,
    text:"this is a sample text data2"
  },
  {
    id:3,
    text:"this is a sample text data3"
  }
])

const handlef=()=>{
  console.log(330)
}

if (users) 
  return <h1>Loading..</h1>;


return (
   
        <>
        
        <header>
          <Welcome name="charles" age="21" course="BCA" BgColor="blue" textcolor="white"/>
          <Welcome name="foden" age="21" course="BCA" BgColor="pink" textcolor="red"/>
          <div> I am learning REact</div>
        <Headers BgColor="red" textcolor="white"></Headers>
        <Course course={["python", "java", "react"]} />



        </header>
        <section>
        <h2>
        <ol>
          {num.filter(n=>n%2==0).map(n=>(
            <li>{n}</li>
          ))}
        </ol>
        </h2>
        <h3>{9*4}</h3>
        <h1>{m+n}</h1>
     <h1>hello this a blank page</h1>
    
     



     </section>

     <section>
      <h6>this is day2</h6>
      <h4>{candi?"yes" : "NO"}</h4>
      <h3>
      {candi?(
        <ol>
          {num.map(n=>(
            <li>{n}</li>
          ))}
        </ol>
      ):"no"}
</h3>


     </section>

     <section>
      <div>
        <h3>task3</h3>
        <Feedback hande={handlef}/>
      </div>
     </section>

     <section>
      <div>
      <div className='cards'>
        <div>
        <Fedback fedback={fedback}/>
     
        </div>
        
      </div>
      </div>
     </section>
     <section>
      <h2>css</h2>
     </section>

     <aside>
      <Content></Content>

     </aside>

     <footer>

     </footer>
        </>
   
  )
}

export default App
