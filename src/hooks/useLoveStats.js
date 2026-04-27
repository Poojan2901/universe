import { useState, useEffect } from 'react'
import { config } from '../data/loveStats'

export default function useLoveStats() {
  const calculate = () => {
    const now = new Date()
    const diff = now - config.startDate

    const totalSeconds = Math.floor(diff / 1000)
    const totalMinutes = Math.floor(diff / (1000 * 60))
    const totalHours   = Math.floor(diff / (1000 * 60 * 60))
    const totalDays    = Math.floor(diff / (1000 * 60 * 60 * 24))
    const totalWeeks   = Math.floor(totalDays / 7)
    const totalMonths  = Math.floor(totalDays / 30.44)

    const hoursTalked  = Math.floor(totalDays * config.avgHoursPerDay)

    // Find next milestone
    const nextMilestone = config.milestones.find(m => m.days > totalDays) || null
    const lastMilestone = [...config.milestones].reverse().find(m => m.days <= totalDays) || null

    return {
      totalDays,
      totalWeeks,
      totalMonths,
      totalHours,
      totalMinutes,
      totalSeconds,
      hoursTalked,
      nextMilestone,
      lastMilestone,
    }
  }

  const [stats, setStats] = useState(calculate)

  useEffect(() => {
    const interval = setInterval(() => setStats(calculate()), 1000)
    return () => clearInterval(interval)
  }, [])

  return stats
}