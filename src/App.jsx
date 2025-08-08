
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
 const[counter,setcounter] = useState(15)
  const maxlimit=20;
  const minlimit =0;
  //let counter = 15

  const addValue=()=>{
    if(counter < maxlimit){
      setcounter(counter+1)
    }
    else{
      alert("maxi value reacheed:");
    }
  }
  const removeValue=()=> {
    if (counter > minlimit){
      setcounter(counter-1)
    }
    else{
      alert("min limit reach");
    }
   
  };
  return (
    <>
      <h1>chai aur react</h1>
      <h2>counter value :  {counter}</h2>
      <button onClick={addValue}>
      Add value{counter}
      </button>
      <br/>
      <button
      onClick={removeValue}>
      Remove value{counter}
      </button>
      <p></p>
    </>
  )
}

export default App
