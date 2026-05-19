import { useState, useEffect } from 'react'
import '../styles/Pomodoro.css'

function PomodoroTimer() {
  const [timeLeft, setTimeLeft] = useState(25*60)
  const [isRunning, setIsRunning] = useState(false)

  useEffect(() => {
    let timer

    if (isRunning && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1)
      }, 1000)
    }

    return () => clearInterval(timer)
  }, [isRunning, timeLeft])

  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60

  return (
    <div className="timer-container">
      <h2>⏳ Pomodoro Timer</h2>

      <div className="timer-display">
        {String(minutes).padStart(2, '0')}:
        {String(seconds).padStart(2, '0')}
      </div>

      <div className="timer-buttons">
        <button onClick={() => setIsRunning(true)}>
          Start
        </button>

        <button onClick={() => setIsRunning(false)}>
          Pause
        </button>

        <button
          onClick={() => {
            setTimeLeft(1500)
            setIsRunning(false)
          }}
        >
          Reset
        </button>
      </div>
    </div>
  )
}

export default PomodoroTimer