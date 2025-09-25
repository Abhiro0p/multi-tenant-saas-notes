import { NextRequest, NextResponse } from 'next/server'
import { testDbConnection } from '@/lib/db'

export async function GET() {
  try {
    // Test database connection
    const dbConnected = await testDbConnection()

    const health = {
      status: 'ok',
      timestamp: new Date().toISOString(),
      database: dbConnected ? 'connected' : 'disconnected',
      environment: process.env.NODE_ENV || 'unknown'
    }

    return NextResponse.json(health)
  } catch (error) {
    console.error('Health check failed:', error)
    return NextResponse.json(
      {
        status: 'error',
        timestamp: new Date().toISOString(),
        error: 'Health check failed'
      },
      { status: 500 }
    )
  }
}