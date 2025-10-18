import { useState, useEffect } from 'react'

export default function PomodoroTimer() {
  const [timeLeft, setTimeLeft] = useState(25 * 60) 
  const [isActive, setIsActive] = useState(false)

  useEffect(() => {
    let intervalId: number | undefined

    if (isActive && timeLeft > 0) {
      intervalId = window.setInterval(() => {
        setTimeLeft((prevTime) => prevTime - 1)
      }, 1000)
    } else if (timeLeft === 0) {
      setIsActive(false)
    }

    return () => {
      if (intervalId) {
        clearInterval(intervalId)
      }
    }
  }, [isActive, timeLeft])

  const handleStart = () => {
    setIsActive(true)
  }

  const handlePause = () => {
    setIsActive(false)
  }

  const handleReset = () => {
    setIsActive(false)
    setTimeLeft(25 * 60)
  }

  const formatTime = (seconds: number): string => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`
  }

  return (
    <div className="bg-gray-800 rounded-lg p-8 text-center">
      {/* Timer Display */}
      <div className="text-6xl font-bold text-white mb-8 font-mono">
        {formatTime(timeLeft)}
      </div>

      {/* Control Buttons */}
      <div className="flex justify-center gap-4">
        <button
          onClick={handleStart}
          disabled={isActive}
          className={`
            px-6 py-2 rounded-md
            font-medium
            ${isActive
              ? 'bg-green-800 text-green-100 cursor-not-allowed'
              : 'bg-green-600 text-white hover:bg-green-700'
            }
            transition-colors duration-150
          `}
        >
          Start
        </button>

        <button
          onClick={handlePause}
          disabled={!isActive}
          className={`
            px-6 py-2 rounded-md
            font-medium
            ${!isActive
              ? 'bg-yellow-800 text-yellow-100 cursor-not-allowed'
              : 'bg-yellow-600 text-white hover:bg-yellow-700'
            }
            transition-colors duration-150
          `}
        >
          Pause
        </button>

        <button
          onClick={handleReset}
          className="
            px-6 py-2 rounded-md
            font-medium
            bg-red-600 text-white
            hover:bg-red-700
            transition-colors duration-150
          "
        >
          Reset
        </button>
      </div>
    </div>
  )
}
