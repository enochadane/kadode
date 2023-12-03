import { NextAuthOptions } from "next-auth";

import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import { signUpUserInCognito } from "@/utils/amplifyAuth";

export const options: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Sign in",
      credentials: {
        username: { label: "Username", type: "text", placeholder: "jsmith" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials, req) {
        // Add logic here to look up the user from the credentials supplied
        console.log(credentials, "from credentials");

        const user = { id: "1", name: "J Smith", email: "jsmith@example.com" };

        if (user) {
          // Any object returned will be saved in `user` property of the JWT
          return user;
        } else {
          // If you return null then an error will be displayed advising the user to check their details.
          return null;

          // You can also Reject this callback with an Error thus the user will be sent to the error page with the error message as a query parameter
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
      console.log(
        user,
        account,
        profile,
        email,
        credentials,
        "signIn callaback called"
      );
      // if ((credentials as any)?.isSignup) {
      //   const email = (credentials as any)?.email;
      //   const password = (credentials as any)?.password;
      //   try {
      //     const res = signUpUserInCognito({ username: email, email, password });
      //   } catch (error) {
      //     console.log("Error while creating user in cognito:", error);
      //   }
      // }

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
    async jwt({ token, user, account, profile }) {
      token.accessToken = account?.access_token;
      console.log(token, account, "jwt callback called");
      return token;
    },
  },
};
