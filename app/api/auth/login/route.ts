import { NextRequest, NextResponse } from 'next/server'
import { connectDB } from '@/lib/db'
import { User } from '@/lib/models/User'
import { signToken, setAuthCookie } from '@/lib/auth'
import { rateLimit } from '@/lib/rateLimit'

export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for') ?? req.headers.get('x-real-ip') ?? 'unknown'
  const rl = rateLimit(`login:${ip}`, 5, 15 * 60 * 1000) // 5 attempts per 15 min

  if (!rl.allowed) {
    return NextResponse.json(
      { error: 'Too many login attempts. Try again later.' },
      {
        status: 429,
        headers: { 'Retry-After': String(Math.ceil((rl.resetAt - Date.now()) / 1000)) },
      }
    )
  }

  try {
    const body = await req.json()
    const username = String(body.username ?? '').trim()
    const password = String(body.password ?? '')

    if (!username || !password) {
      return NextResponse.json({ error: 'Username and password are required.' }, { status: 400 })
    }

    await connectDB()
    const user = await User.findOne({ username })

    const isValid = user ? await user.comparePassword(password) : false

    if (!user || !isValid) {
      return NextResponse.json({ error: 'Invalid credentials.' }, { status: 401 })
    }

    const token = signToken({ userId: String(user._id), username: user.username })
    await setAuthCookie(token)

    return NextResponse.json({ success: true, username: user.username })
  } catch (err) {
    console.error('[login]', err)
    return NextResponse.json({ error: 'Internal server error.' }, { status: 500 })
  }
}
