import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import api from '@/lib/api';

export async function GET() {
  const token = (await cookies()).get('jwt_token')?.value;
  if (!token) return NextResponse.json({ message: 'Not authorized' }, { status: 401 });

  try {
    const response = await api.get(`/notifications`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return NextResponse.json(response.data);
  } catch (error: any) {
    return NextResponse.json({ message: error.response?.data?.message }, { status: 400 });
  }
}