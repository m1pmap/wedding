import { useEffect, useState } from 'react'
import { wedding } from '../data/wedding'

function getTimeLeft() {
  const difference = Math.max(0, wedding.date.getTime() - Date.now())
  return {
    difference,
    days: Math.floor(difference / 86_400_000),
    hours: Math.floor((difference / 3_600_000) % 24),
    minutes: Math.floor((difference / 60_000) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  }
}

export function useCountdown() {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft)

  useEffect(() => {
    const timer = window.setInterval(() => setTimeLeft(getTimeLeft()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  return timeLeft
}
