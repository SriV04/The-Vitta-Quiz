import express from 'express'
import { createServer } from 'node:http'
import { resolve } from 'node:path'
import { Server } from 'socket.io'
import { findQuestion } from '../src/quizData.ts'

const app = express()
const httpServer = createServer(app)
const io = new Server(httpServer)
type ScreenState = { screen: 'topics' | 'question'; questionId: string | null; answerRevealed: boolean }
let state: ScreenState = { screen: 'topics', questionId: null, answerRevealed: false }

io.on('connection', (socket) => {
  socket.emit('screen:state', state)
  socket.on('controller:open-question', (questionId: unknown) => {
    if (typeof questionId !== 'string' || !findQuestion(questionId)) return
    state = { screen: 'question', questionId, answerRevealed: false }
    io.emit('screen:state', state)
  })
  socket.on('controller:reveal-answer', () => {
    if (state.screen !== 'question') return
    state = { ...state, answerRevealed: true }
    io.emit('screen:state', state)
  })
  socket.on('controller:show-topics', () => {
    state = { screen: 'topics', questionId: null, answerRevealed: false }
    io.emit('screen:state', state)
  })
})

const distPath = resolve(process.cwd(), 'dist')
app.use(express.static(distPath))
app.get('/{*path}', (_request, response) => {
  response.sendFile(resolve(distPath, 'index.html'))
})

const port = Number(process.env.PORT ?? 3000)
httpServer.listen(port, '0.0.0.0', () => {
  console.log(`Quiz app and Socket.IO listening on port ${port}`)
})
