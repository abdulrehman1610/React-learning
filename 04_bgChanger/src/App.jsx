import { useState } from 'react'
import Button from './components/Button'


function App() {
  let [color, setColor] = useState('olive')
  

  return (
    <>
      <div className='w-full h-screen duration-200'
      style={{backgroundColor:color}}>

      <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2">

        <div className='flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-2xl'>
         
         <Button onClick={()=>setColor('white')} buttonName='white'/>
         <Button onClick={()=>setColor('blue')} buttonName='blue'/>
         <Button onClick={()=>setColor('black')} buttonName='black'/>
         <Button onClick={()=>setColor('red')} buttonName='red'/>


        </div>

      </div>

      </div>
      
    </> 
  )
}

export default App
