'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'burneymalo';

export async function login(password: string) {
  if (password === ADMIN_PASSWORD) {
    cookies().set('malotec-admin-password', password, { 
        httpOnly: true, 
        secure: process.env.NODE_ENV === 'production',
        maxAge: 60 * 60 * 24 * 7, // 1 week
        path: '/',
    });
    return { success: true };
  } else {
    return { error: 'Invalid password' };
  }
}

export async function logout() {
    cookies().delete('malotec-admin-password');
    redirect('/dmalo');
}
