import { useState } from 'react'
import './App.css'

function App() {
  let [count,setcounter] = useState(5)

  const add = ()=>{
    if (count >= 10){
      setcounter(10)
    }
    else{
      setcounter(count+1)
    }
  }

  const subtract = ()=>{
    if (count <= 0){
      setcounter(0)
    }
    else{
      setcounter(count-1)
    }
  }


  return (
    <>
      <h1>Count : {count}</h1>
      <button onClick={add}>Increment</button>
      <button onClick={subtract}>Decremet</button>
    </>
  )
}

export default App
