import { Server } from 'socket.io'

export function initSocketHandlers(io: Server) {
  io.on('connection', (socket) => {
    console.log(`[Socket] Client connected: ${socket.id}`)

    socket.on('join_session', (sessionId: string) => {
      socket.join(sessionId)
      console.log(`[Socket] ${socket.id} joined session ${sessionId}`)
    })

    socket.on('leave_session', (sessionId: string) => {
      socket.leave(sessionId)
    })

    socket.on('typing', (data: { sessionId: string; isTyping: boolean }) => {
      socket.to(data.sessionId).emit('user_typing', data)
    })

    socket.on('disconnect', () => {
      console.log(`[Socket] Client disconnected: ${socket.id}`)
    })
  })

  // Broadcast live metrics every 30 seconds
  setInterval(() => {
    io.emit('metrics_update', {
      activeSessions: Math.floor(240 + Math.random() * 20),
      ticketsPerMinute: Math.floor(3 + Math.random() * 5),
      aiResolutionRate: Math.round(91 + Math.random() * 6),
      timestamp: new Date().toISOString(),
    })
  }, 30_000)
}
