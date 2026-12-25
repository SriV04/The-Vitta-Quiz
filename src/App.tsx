import { useEffect, useState } from 'react'
import { io } from 'socket.io-client'
import { Controller } from './pages/Controller'
import { Quiz } from './pages/Quiz'
import type { ScreenState } from './screenState'

export default function App() {
  const [path, setPath] = useState(window.location.pathname)
  const [connected, setConnected] = useState(false)
  const [screen, setScreen] = useState<ScreenState>({ screen: 'topics', questionId: null, answerRevealed: false })
  const [sendCommand, setSendCommand] = useState<(event: string, payload?: string) => void>(() => () => undefined)

  useEffect(() => {
    const socket = io()
    setSendCommand(() => (event, payload) => socket.emit(event, payload))
    socket.on('connect', () => setConnected(true))
    socket.on('disconnect', () => setConnected(false))
    socket.on('screen:state', setScreen)
    const onPopState = () => setPath(window.location.pathname)
    window.addEventListener('popstate', onPopState)
    return () => {
      socket.disconnect()
      window.removeEventListener('popstate', onPopState)
    }
  }, [])

  const navigate = (nextPath: string) => {
    window.history.pushState({}, '', nextPath)
    setPath(nextPath)
  }

  // The host uses /controller on a separate device; / remains the shared display.
  return (
    path === '/controller'
      ? <Controller screen={screen} connected={connected} onNavigate={navigate} onCommand={sendCommand} />
      : <Quiz screen={screen} connected={connected} onNavigate={navigate} />
  )
}
