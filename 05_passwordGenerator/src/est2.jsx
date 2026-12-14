import { useState , useCallback , useEffect , useRef} from 'react'
import './App.css'

function App() {
  const [length , setlength] = useState(8)
  const [numberAllowed , setnumberAllowed] = useState(false)
  const [charAllowed , setcharAllowed] = useState(false)
  const [password , setPassword] = useState("")

  const passwordGenerator = useCallback(
    () => {
      let pass = ""
      let str  = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

      if (numberAllowed) str += '0123456789'
      if (charAllowed) str += '!@#$%^&*()_+{}[]<>?/'

      for (let i = 0; i < length; i++) {
        let char = Math.floor(Math.random()*str.length + 1)
        pass += str.charAt(char) 
        
      }
      
        setPassword(pass)
      }, [length, numberAllowed, charAllowed, setPassword])
      
      
  // useEffect hook.........
  useEffect(() => { passwordGenerator() },[length, numberAllowed, charAllowed, passwordGenerator])

  // useRef hook............
  const passwordRef = useRef(null)
  const copyPassToClipboard = useCallback( () => {
    passwordRef.current?.select();
    window.navigator.clipboard.writeText(password)

  }, [password] )



  return (
    <>
    <h1 className='text-4xl font-bold text-center text-white my-8 tracking-wide'>
      Password Generator
    </h1>

    <div className='w-full max-w-md mx-auto bg-zinc-900 border border-zinc-700 rounded-xl p-6 text-amber-50 shadow-lg flex flex-col gap-5'>

      <div className='flex rounded-lg overflow-hidden border border-zinc-700'>

        <input 
          className='w-full bg-zinc-800 text-amber-400 placeholder-zinc-500 px-4 py-3 outline-none font-mono text-lg'
          type="text"
          value={password}
          placeholder='password'
          readOnly
          ref={passwordRef}
        />

        <button 
        onClick={copyPassToClipboard}
        className='bg-amber-500 hover:bg-amber-600 active:bg-amber-700 text-black font-semibold px-5 py-3 uppercase text-sm tracking-wider transition-colors cursor-pointer shrink-0'>
          copy
        </button>

      </div>

      <div className='flex items-center gap-4 bg-zinc-800/60 px-4 py-3 rounded-lg border border-zinc-800'>
        <input 
          type="range"
          min={8}
          max={20}
          value={length}
          onChange={(e)=>{Number(setlength(e.target.value))}}
          className='w-full accent-amber-500 cursor-pointer'
        />
        <label className='text-amber-400 font-mono font-semibold text-right'>
          {length}
        </label>
      </div>

      <div className='flex items-center justify-center gap-2 bg-zinc-800/60 px-4 py-3 rounded-lg border border-zinc-800 text-sm'>
        <input 
          type="checkbox"
          defaultChecked={numberAllowed}
          id='numberInput'
          onChange={() => setnumberAllowed((prev) => !prev)}
          className='w-4 h-4 accent-amber-500 cursor-pointer'
        />
        <label className='text-zinc-200 select-none mr-6'>Numbers</label>

        <input 
          type="checkbox"
          defaultChecked={charAllowed}
          id='charInput'
          onChange={() => setcharAllowed((prev) => !prev)}
          className='w-4 h-4 accent-amber-500 cursor-pointer'
        />
        <label className='text-zinc-200 select-none'>Characters</label>
      </div>

    </div>

    </>
  )
}

export default App
