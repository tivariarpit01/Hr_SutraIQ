import { NextResponse } from 'next/server';
import api from '@/lib/api';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { token, password } = body;

    // Call your external Express backend
    const response = await api.post(`/auth/set-password`, {
      token,
      password
    });

    return NextResponse.json(response.data);

  } catch (error: any) {
    return NextResponse.json(
      { message: error.response?.data?.message || 'An error occurred' },
      { status: 400 }
    );
  }
}