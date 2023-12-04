import { NextAuthOptions } from "next-auth";

import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import { CognitoIdentityProvider as CognitoIdentityServiceProvider } from "@aws-sdk/client-cognito-identity-provider";
import AWS from "aws-sdk";

AWS.config.update({
  region: process.env.COGNITO_USER_POOL_REGION,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID as string,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY as string,
  },
  httpOptions: {
    timeout: 400000,
  },
});

const cognito = new AWS.CognitoIdentityServiceProvider({
  apiVersion: "2016-04-18",
  region: process.env.COGNITO_USER_POOL_REGION,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID as string,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY as string,
  },
});

async function checkUserExists(email: string) {
  try {
    const cognitoParams = {
      UserPoolId: process.env.COGNITO_USER_POOL_ID as string,
      Username: email,
    };

    const user = await cognito.adminGetUser(cognitoParams).promise();
    console.log("User exists", user);
    return true;
  } catch (error) {
    if ((error as any).code === "UserNotFoundException") {
      console.log("User not found");
      return false;
    } else {
      console.error("Error checking user:", error);
      throw error;
    }
  }
}

export const options: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Sign in",
      credentials: {
        username: { label: "Username", type: "text", placeholder: "jsmith" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials, req) {
        let user;
        if ((credentials as any).userIsInCognito) {
          user = {
            id: (credentials as any).email,
            email: (credentials as any).email,
          };
        }
        console.log(credentials, user, "from credentials");

        if (user) {
          return user;
        } else {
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
      console.log(
        user,
        account,
        profile,
        email,
        credentials,
        "signIn callaback called"
      );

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
