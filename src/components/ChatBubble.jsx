import { motion } from 'framer-motion'

export default function ChatBubble({ message, index }) {
  const isMe = message.from === 'me'

  return (
    <motion.div
      initial={{ opacity: 0, x: isMe ? 40 : -40, y: 10 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className={`flex ${isMe ? 'justify-end' : 'justify-start'} mb-3`}
    >
      <div
        className={`
          max-w-[75%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed
          ${isMe
            ? 'bg-white/10 text-white rounded-tr-sm'
            : 'bg-white/20 text-white rounded-tl-sm'
          }
        `}
      >
        {message.text}
      </div>
    </motion.div>
  )
}