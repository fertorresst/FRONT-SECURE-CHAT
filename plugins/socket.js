import { io } from 'socket.io-client'

export default ({ store }, inject) => {
  let token = null
  if (process.client) {
    token = localStorage.getItem('token')
  }

  const socket = io('https://localhost:3001', {
    autoConnect: false,
    secure: true,
    auth: { token },
    rejectUnauthorized: false, // desarrollo: CA personalizada
    transports: ['websocket', 'polling'],
    reconnection: true,
    reconnectionDelay: 1000,
    reconnectionAttempts: 5
  })

  // reconectar con nuevo token (si cambia)
  inject('socket', socket)
  inject('socketConnect', (newToken) => {
    socket.auth = { token: newToken }
    if (!socket.connected) {
      socket.connect()
    }
  })
}
