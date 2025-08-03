// app/api/auth/register/route.ts

import { NextResponse } from 'next/server';
import axios from 'axios';

const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { fullName, email, password } = body;

    if (!fullName || !email || !password) {
      return NextResponse.json(
        { message: 'All fields are required.' },
        { status: 400 }
      );
    }

    // 1. Call your Express backend to register
    const response = await axios.post(`${BACKEND_URL}/auth/register`, {
      fullName,
      email,
      password,
    });

    const { token } = response.data;

    if (!token) {
      return NextResponse.json({ message: 'Registration failed' }, { status: 400 });
    }

    // 2. Set cookie via NextResponse
    const res = NextResponse.json({ success: true });

    res.cookies.set('jwt_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      path: '/',
      maxAge: 60 * 60 * 24, // 1 day
    });

    return res;

  } catch (error: any) {
    console.error('[REGISTER_API_ERROR]', error.response?.data || error.message);
    return NextResponse.json(
      { message: error.response?.data?.message || 'An error occurred' },
      { status: 400 }
    );
  }
}
