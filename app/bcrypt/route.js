import { NextResponse } from 'next/server'
import bcrypt from 'bcrypt'

export async function GET (req) {
  const password = req.nextUrl.searchParams.get('pass') ?? ''

  if (password === '') {
    return NextResponse.json({ error: 'Password is not set' }, { status: 400 })
  }

  const result = await bcrypt.hash(password, 10)
  return NextResponse.json({ result })
}
