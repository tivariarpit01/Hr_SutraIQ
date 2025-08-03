import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import axios from 'axios';

const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export async function POST(request: Request) {
  // Get the auth token from the cookie
  const cookieStore = await cookies();
  const token = cookieStore.get('jwt_token')?.value;

  if (!token) {
    return NextResponse.json({ message: 'Not authorized' }, { status: 401 });
  }

  try {
    const body = await request.json();

    // Call your Express backend with the data and token
    const response = await axios.post(`${BACKEND_URL}/employees`, body, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return NextResponse.json(response.data);

  } catch (error: any) {
    console.error('[EMPLOYEE_API_ERROR]', error.response?.data);
    return NextResponse.json(
      { message: error.response?.data?.message || 'An error occurred' },
      { status: 400 }
    );
  }
}