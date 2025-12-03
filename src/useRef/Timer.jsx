import {useRef} from 'react'

const Timer = () => {
    const timerRef=useRef(null)
    const startTimer=()=>{
        timerRef.current=setInterval(()=>{
            console.log("tick...");
            
        },1000)
    }
    const stopTime=()=>{
        clearInterval(timerRef.current)
    }
  return (
    <div>
      <button onClick={startTimer}>start</button>
      <button onClick={stopTime}>stop</button>
    </div>
  )
}

export default Timer
