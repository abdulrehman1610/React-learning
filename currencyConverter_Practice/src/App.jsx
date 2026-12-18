import { useState } from 'react'
import useCurrencyInfo from './Hooks/useCurrencyInfo'
import { InputBox } from './Components'


function App() {
  const [amount, setAmount] = useState("")
  const [from,   setFrom]   = useState("usd")
  const [to,     seTo]      = useState("pkr")
  const [convertedAmount, setConvertedAmount] = useState(0)
  
  const currencyInfo = useCurrencyInfo(from)
  const options = Object.keys(currencyInfo)

  const convert = () => {
    setConvertedAmount(Number(amount || 0) * (currencyInfo[to] || 0))
  }


  return (
    <>
      
    </>
  )
}

export default App
