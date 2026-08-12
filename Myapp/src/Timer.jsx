import React ,{useState} from 'react'

const Timer = () => {
    const [Timer,setTimer]=useState(0)
    // const timers=useRef(null)
    
   const start = () => {
    timers= setInterval(() => {
      setTimer((prev) => prev + 1)
    }, 1000)
  }

  const stop=()=>{
    clearInterval(timers)
  }

  const reset=()=>{
    setTimer(0)
  }

  return (
    <div>
      <h1>Timer</h1>
      <p>{Timer}</p>
      <button onClick={start}>Start</button>
      <button onClick={stop}>Stop</button>
      <button onClick={reset}>Reset</button>
    </div>
  )
}

export default Timer
