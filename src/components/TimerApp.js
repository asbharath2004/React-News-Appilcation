import React from 'react'

function TimerApp() {
    const [time, setTime] = React.useState(0)
    const [running, setRunning] = React.useState(false)
    React.useEffect(() => {
        let timer; 
        if (running) {
            timer = setInterval(() => {
                setTime(prevTime => prevTime + 1)
            }, 1000)
        }

        return () => clearInterval(timer)
    }, [running]);
  return (
    <div>
      <h1>Timer Application</h1>
      <p>Elapsed Time: {time} seconds</p>
        <button onClick={() => setRunning(true)} style={{margin: '5px',background: '#25abcb',color:'white',border:'none',padding:'5px'}}>Start</button>
        <button onClick={() => setRunning(false)} style={{margin: '5px',background: '#25abcb',color:'white',border:'none',padding:'5px'}}>Stop</button>
        <button onClick={() => setTime(0)} style={{margin: '5px',background: '#25abcb',color:'white',border:'none',padding:'5px'}}>Reset</button> 
    </div>
  )
}

export default TimerApp