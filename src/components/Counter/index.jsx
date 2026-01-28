// Write your code here
import {useState} from 'react'
import './index.css'

const Counter = () => {
  const [count, setCount] = useState(0)

  const onIncrease = () => {
    setCount(prevCount => prevCount + 1)
  }

  const onDecrease = () => {
    setCount(prevCount => prevCount - 1)
  }

  return (
    <div className="counter-container">
      <div className="counter-card">
        <h1 className="count-text">Count {count}</h1>
        <button type="button" className="button" onClick={onIncrease}>
          Increase
        </button>
        <button type="button" className="button" onClick={onDecrease}>
          Decrease
        </button>
      </div>
    </div>
  )
}

export default Counter
