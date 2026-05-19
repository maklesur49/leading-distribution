require('dotenv').config()

const express = require('express')
const cors = require('cors')
const http = require('http')
const { Server } = require('socket.io')

const leadRoutes = require('./routes/leadRoutes')
const providerRoutes = require('./routes/providerRoutes')
const webhookRoutes = require('./routes/webhookRoutes')

const app = express()

const server = http.createServer(app)

const io = new Server(server, {
  cors: {
    origin: '*'
  }
})

app.use(cors())
app.use(express.json())

app.set('io', io)

app.use('/api/leads', leadRoutes)
app.use('/api/providers', providerRoutes)
app.use('/api/webhook', webhookRoutes)

io.on('connection', (socket) => {
  console.log('Client Connected')
})

server.listen(process.env.PORT, () => {
  console.log(`Server Running On ${process.env.PORT}`)
})