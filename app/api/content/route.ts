import { NextRequest, NextResponse } from 'next/server'
import { connectDB } from '@/lib/db'
import { Content } from '@/lib/models/Content'
import { getTokenFromRequest, verifyToken } from '@/lib/auth'
import { sanitizeObject } from '@/lib/sanitize'

export async function GET() {
  try {
    await connectDB()
    let content = await Content.findOne().lean()
    if (!content) {
      const created = await Content.create({})
      content = created.toObject()
    }
    return NextResponse.json(content)
  } catch (err) {
    console.error('[content GET]', err)
    return NextResponse.json({ error: 'Failed to fetch content.' }, { status: 500 })
  }
}

export async function PATCH(req: NextRequest) {
  const token = getTokenFromRequest(req)
  if (!token || !verifyToken(token)) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 })
  }

  try {
    const body = await req.json()
    const sanitized = sanitizeObject(body as Record<string, unknown>)

    await connectDB()
    const content = await Content.findOneAndUpdate(
      {},
      { $set: sanitized },
      { new: true, upsert: true, runValidators: true }
    ).lean()

    return NextResponse.json(content)
  } catch (err) {
    console.error('[content PATCH]', err)
    return NextResponse.json({ error: 'Failed to update content.' }, { status: 500 })
  }
}
