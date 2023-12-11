import { NextAuthOptions } from "next-auth";

import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";

import bcrypt from "bcrypt";

import UserRepository from "@/repositories/user";

export const options: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials, req) {
        try {
          const user = await UserRepository.getByEmail(
            (credentials as { email?: string })?.email ?? ""
          );

          const match = await bcrypt.compare(
            credentials?.password as string,
            user.password
          );

          if (user && match) {
            return user;
          } else {
            return null;
          }
        } catch (error) {
          console.error("Error fetching user data:", error);
          return null;
        }
      },
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
      httpOptions: {
        timeout: 400000,
      },
    }),
  ],
  callbacks: {
    async signIn({
      user,
      account,
      profile,
      email,
      credentials,
    }): Promise<boolean> {
      try {
        const existingUser = await UserRepository.getByEmail(
          user.email as string
        );

        if (!existingUser) {
          await UserRepository.create({
            email: user.email,
          });
        }
      } catch (error) {
        console.log("Error when creating a google user", error);
        return false;
      }

      if (!user) {
        return false;
      }
      return true;
    },
    async redirect({ url, baseUrl }) {
      console.log(url, baseUrl, "redirect callback called");
      return baseUrl;
    },
    async session({ session, user, token }) {
      if (token.accessToken) {
        session.accessToken = token.accessToken as string;
      }
      console.log(session, token, "session callback called");
      return session;
    },
    async jwt({ token, user, account, profile, isNewUser }) {
      token.accessToken = account?.access_token;
      console.log(user, "jwt callback called");
      return token;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
  pages: {
    signIn: "/signin",
    newUser: "/signup",
    error: undefined,
  },
};
