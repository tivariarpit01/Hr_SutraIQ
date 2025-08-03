import { NextResponse } from 'next/server';

export async function POST() {
  try {
    const response = NextResponse.json({ success: true, message: 'Logged out' });

    // Clear the cookie using response.cookies.set (THIS is the magic)
    response.cookies.set('jwt_token', '', {
      httpOnly: true,
      path: '/',
      maxAge: 0,
    });

    return response;

  } catch (error) {
    console.error('[LOGOUT_API_ERROR]', error);
    return NextResponse.json({ message: 'An error occurred' }, { status: 500 });
  }
}
