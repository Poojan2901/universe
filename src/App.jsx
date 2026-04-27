import { useState } from 'react'
import Landing from './components/Landing'
import Timeline from './components/Timeline'
import Galaxy from './components/Galaxy'
import MusicPlayer from './components/MusicPlayer'
import OurMap from './components/OurMap'
import Chatbot from './components/Chatbot'
import LetterEngine from './components/LetterEngine'
import LoveStats from './components/LoveStats'
import SecretVault from './components/SecretVault'
import FunZone from './components/FunZone'
import Finale from './components/Finale'

export default function App() {
  const [entered, setEntered] = useState(false)

  if (!entered) {
    return <Landing onEnter={() => setEntered(true)} />
  }

  return (
    <main className="bg-black text-white">
      <Timeline />
      <Galaxy />
      <FunZone />
      <MusicPlayer />
      <OurMap />
      <Chatbot />
      <LetterEngine />
      <LoveStats />
      <SecretVault />
      <Finale onRestart={() => setEntered(false)} />
    </main>
  )
}