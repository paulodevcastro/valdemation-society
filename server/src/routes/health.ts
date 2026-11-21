import { Router } from 'express'
import { pool } from '../db/pool.js'

export const healthRouter = Router()

healthRouter.get('/', async (_request, response) => {
  try {
    await pool.query('SELECT 1')
    response.json({ status: 'ok', database: 'connected' })
  } catch (error) {
    console.error('Health check could not reach PostgreSQL:', error)
    response.status(503).json({ status: 'error', database: 'unavailable' })
  }
})
