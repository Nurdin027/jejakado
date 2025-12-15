import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import {authConfig} from './auth.config';
import {z} from 'zod';
import bcrypt from 'bcrypt';
import db from "@/lib/db";

export const {auth, signIn, signOut} = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      async authorize(credentials) {
        const parsedCredentials = z
          .object({username: z.string(), password: z.string().min(6)})
          .safeParse(credentials);

        if (parsedCredentials.success) {
          const {username, password} = parsedCredentials.data;
          const user = await db.user.findFirst({
            where: {username: username},
          });
          if (!user) return null;
          console.log(user)
          const passwordsMatch = await bcrypt.compare(password, user.hashed_password);

          if (passwordsMatch) return user;
        }

        console.log('Invalid credentials');
        return null;
      },
    }),
  ],
});