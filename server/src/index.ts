import cors from 'cors'
import express from 'express'
import { env } from './config/env.js'
import { pool } from './db/pool.js'
import { healthRouter } from './routes/health.js'

const app = express()

app.use(cors({ origin: env.clientOrigin }))
app.use(express.json({ limit: '1mb' }))
app.use('/api/v1/health', healthRouter)

const server = app.listen(env.port, () => {
  console.log(`Valdemation Society API listening on http://localhost:${env.port}`)
})

function shutdown() {
  server.close(() => {
    void pool.end().then(() => process.exit(0))
  })
}

process.on('SIGINT', shutdown)
process.on('SIGTERM', shutdown)
