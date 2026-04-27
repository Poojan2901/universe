export const config = {
  // 💜 The day everything changed — her birthday, his message, their beginning
  heartConnectedDate: new Date('2024-12-03T00:00:00'),

  // 💍 Official — the day she asked, the day he said yes
  startDate: new Date('2025-03-15T00:00:00'),

  // Labels for each date (shown in the stats UI)
  dateLabels: {
    heart: {
      label: "Dil wala connection",   // heart-wala connection 🫶
      emoji: "💜",
      description: "The day a birthday wish started everything"
    },
    official: {
      label: "Officially ours",
      emoji: "💍",
      description: "The day she asked, the day he said yes"
    }
  },

  // Next meetup — July 31st 2025 ✈️
  nextMeetup: {
    date: new Date('2025-07-31T00:00:00'),
    label: "Next time I see my Kira",
    emoji: "🛤️",
  },

  // Milestones counted from official start date (15 March 2025)
  milestones: [
    { days: 50,   label: "50 days of officially us",     emoji: "🌱" },
    { days: 100,  label: "100 days together",            emoji: "🎉" },
    { days: 200,  label: "200 days strong",              emoji: "💪" },
    { days: 365,  label: "One whole year 🥺",            emoji: "🎂" },
    { days: 500,  label: "500 days of chaos & love",     emoji: "🌪️" },
    { days: 730,  label: "Two years, still us",          emoji: "💜" },
    { days: 1000, label: "1000 days. Legendary.",        emoji: "👑" },
  ],

  // Approximate hours per day talked
  avgHoursPerDay: 4,
}