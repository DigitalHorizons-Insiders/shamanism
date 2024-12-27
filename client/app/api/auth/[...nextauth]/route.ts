import axios from "axios";
import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import { jwtDecode } from "jwt-decode";
import { JwtPayload } from "jwt-decode";

interface CustomJwtPayload extends JwtPayload {
  email: string;
  id: string;
  role: string;
}

interface User {
  email: string;
  id: string;
  role: string;
  token: string;
}

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Username", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        try {
          const response = await axios.post(
            `${process.env.BACKEND_BASE_URL}/auth/admin`,
            {
              email: credentials?.email,
              password: credentials?.password,
            }
          );

          if (response.status === 200) {
            const { token } = response.data;
            const { email, id, role } = jwtDecode<CustomJwtPayload>(token);
            const user: User = { email, id, role, token };
            return { ...user };
          } else {
            return null;
          }
        } catch (error) {
          console.error("Error during authentication:", error);
          return null; // Return null in case of an error
        }
      },
    }),
    GoogleProvider({
      clientId:
        "20361284562-3qjt3g0f3njkot818slldg8c191251hb.apps.googleusercontent.com",
      clientSecret: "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",
    }),
  ],
  pages: {
    signIn: "/signin", // Redirect to your custom sign-in page
    signOut: "/signin",
    error: "/signin",
  },
  callbacks: {
    async signIn({ account, profile }) {
      if (account?.provider === "google") {
        try {
          const response = await axios.post(
            `${process.env.BACKEND_BASE_URL}/auth/user`,
            {
              email: profile?.email,
              googleId: profile?.sub,
              name: profile?.name,
              provider: "google",
            }
          );
          if (response.status === 200) {
            const { token } = response.data;
            account.access_token = token;
            return true;
          }
          return false;
        } catch (error) {
          console.error("Error during Google authentication:", error);
          return false;
        }
      }
      return true;
    },
    async jwt({ token, user, account }) {
      if (user) {
        token.accessToken = user.token;
        token.email = user.email;
        token.id = user.id;
        token.role = user.role;
      }

      if (account?.provider === "google") {
        const accessToken = account.access_token;
        if (accessToken) {
          const decoded = jwtDecode<CustomJwtPayload>(accessToken);
          token.accessToken = accessToken;
          token.email = decoded.email;
          token.id = decoded.id;
          token.role = decoded.role;
        }
      }
      return token;
    },
    async session({ session, token }) {
      if (session?.user) {
        session.user.token = token.accessToken;
        session.user.id = token.id;
        session.user.email = token.email;
        session.user.role = token.role;
      }
      console.log("Session in session callback:", session);
      return session;
    },
  },
  secret: "T5cB0PfSXR/DNmE7z8ZcY2sROn3VsXB4oXPbS5u0+90=",
});

export { handler as GET, handler as POST };
