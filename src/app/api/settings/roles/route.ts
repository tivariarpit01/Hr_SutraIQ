import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import api from '@/lib/api';

export async function POST(request: Request) {
  const token = (await cookies()).get('jwt_token')?.value;
  if (!token) return NextResponse.json({ message: 'Not authorized' }, { status: 401 });

  try {
    const body = await request.json(); // body: { name: string, permissions: string[] }
    const response = await api.post(`/settings/roles`, body, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return NextResponse.json(response.data);
  } catch (error: any) {
    return NextResponse.json({ message: error.response?.data?.message }, { status: 400 });
  }
}