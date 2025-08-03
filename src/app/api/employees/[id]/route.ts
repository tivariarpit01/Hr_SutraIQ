import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import api from '@/lib/api';

// --- Function to UPDATE an Employee ---
export async function PUT(request: Request, { params }: { params: { id: string } }) {
  const token = (await cookies()).get('jwt_token')?.value;
  if (!token) return NextResponse.json({ message: 'Not authorized' }, { status: 401 });

  try {
    const body = await request.json();
    const response = await api.put(`/employees/${params.id}`, body, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return NextResponse.json(response.data);
  } catch (error: any) {
    return NextResponse.json({ message: error.response?.data?.message }, { status: 400 });
  }
}

// --- Function to DELETE an Employee ---
export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  const token = (await cookies()).get('jwt_token')?.value;
  if (!token) return NextResponse.json({ message: 'Not authorized' }, { status: 401 });

  try {
    const response = await api.delete(`/employees/${params.id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return NextResponse.json(response.data);
  } catch (error: any) {
    return NextResponse.json({ message: error.response?.data?.message }, { status: 400 });
  }
}