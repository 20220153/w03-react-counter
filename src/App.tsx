import './App.css'
import { useState } from 'react' // state를 사용
// first class object
// first class function
// first class citizen
function App() {
  const [count, setCount] = useState(0) // ()안에는 초기값을 넣음.
  // const plusOne = (prev: number) => prev + 1

  
  return (
    <div>
      <h1>카운터 {count}</h1>
      <button 
      onClick = {() => { 
      setCount(prev => prev + 1)
      }}
      >증가</button>
    </div>
  )
}

export default App