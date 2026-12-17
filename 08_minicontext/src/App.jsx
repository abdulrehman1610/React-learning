import UserContextProvider from './context/UserContecxtProvider'
import './App.css'

function App() {

  return (
    <UserContextProvider>
      <h1>Hello World</h1>
    </UserContextProvider >
  )
}

export default App
 