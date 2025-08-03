import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import api from '@/lib/api';

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  const token = (await cookies()).get('jwt_token')?.value;
  if (!token) return NextResponse.json({ message: 'Not authorized' }, { status: 401 });

  try {
    const body = await request.json(); // body will contain { status: 'Approved' } or { status: 'Rejected' }
    const response = await api.put(`/leave-requests/${params.id}`, body, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return NextResponse.json(response.data);
  } catch (error: any) {
    return NextResponse.json({ message: error.response?.data?.message }, { status: 400 });
  }
}