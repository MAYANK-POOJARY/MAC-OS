import React, { useEffect, useState } from 'react'

const getDateTime = () => {
  const now = new Date()

  const date = now.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  })

  const time = now.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  })

  return `${date.replace(","," ")} ${time}`
}

const DateTime = () => {
  const [currentTime, setCurrentTime] = useState(getDateTime)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(getDateTime())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return <div>{currentTime}</div>
}

export default DateTime
