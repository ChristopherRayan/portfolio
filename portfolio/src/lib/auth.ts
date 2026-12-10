import { NextRequest } from 'next/server';
import { rateLimit } from './rateLimit';
import NextAuth from 'next-auth';
import { authConfig } from './auth.config';
import CredentialsProvider from 'next-auth/providers/credentials';
import dbConnect from '@/lib/db';
import User from '@/models/User';
import bcrypt from 'bcryptjs';

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  session: { strategy: 'jwt', maxAge: 600 },
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials, request) {
        const { success } = await rateLimit(new NextRequest(request), 10, 15 * 60 * 1000);
        if (!success) return null;
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        const email = (credentials.email as string).trim().toLowerCase();
        const password = credentials.password as string;

        const adminEmail = (process.env.ADMIN_EMAIL || '').replace(/['"]+/g, '').trim().toLowerCase();
        const adminPasswordHash = (process.env.ADMIN_PASSWORD_HASH || '').replace(/['"]+/g, '').trim();


        // --- 1. Admin Verification ---
        if (adminEmail && adminPasswordHash && email === adminEmail) {
          const isValid = await bcrypt.compare(password, adminPasswordHash);
          
          if (isValid) {
            return { id: 'admin', email: adminEmail, name: 'Admin', role: 'admin' };
          } else {
            return null; 
          }
        }

        // --- 2. Database User Verification ---
        try {
          await dbConnect();
          const user = await User.findOne({ email });
          if (user && await bcrypt.compare(password, user.passwordHash)) {
            return { id: user._id.toString(), email: user.email, name: user.name };
          }
        } catch (error) {
          console.error('Auth error:', error);
        }

        return null;
      },
    }),
  ],
});

// Public requests remain anonymous until authentication is configured.
export async function currentSession() {
  if (!process.env.AUTH_SECRET && !process.env.NEXTAUTH_SECRET) return null;
  return auth();
}
