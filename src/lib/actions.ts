'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { getAdminPassword } from '@/lib/auth';

export async function login(password: string) {
  const adminPassword = getAdminPassword();
  if (password === adminPassword) {
    cookies().set('malotec-admin-password', password, { 
        httpOnly: true, 
        secure: process.env.NODE_ENV === 'production',
        maxAge: 60 * 60 * 24 * 7, // 1 week
        path: '/',
    });
    // Redirect on the server-side
    redirect('/dmalo/dashboard');
  } else {
    // Return an error for the client to handle
    return { error: 'Invalid password' };
  }
}

export async function logout() {
    cookies().delete('malotec-admin-password');
    redirect('/dmalo');
}
