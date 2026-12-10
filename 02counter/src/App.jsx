
import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const addValue = () => {
    setCount((prevCount) => prevCount + 1)
  }

  const removeValue = () => {
    if (count > 0) {
      setCount((prevCount) => prevCount - 1)
    }
  }

  const resetValue = () => {
    setCount(0)
  }

  return (
    <>
      <h1>Counter App</h1>
      <h2>Counter Value: {count}</h2>

      <button onClick={addValue}>Add Value</button>

      <button onClick={removeValue}>Remove Value</button>

      <button onClick={resetValue}>Reset</button>

      <p>This is a simple React Counter App</p>
    </>
  )
}

export default App
