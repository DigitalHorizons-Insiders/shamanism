import axios from "axios";
import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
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
        const email = credentials?.email?.trim();
        const password = credentials?.password?.trim();

        if (!email || !password) {
          throw new Error("Please enter both email and password.");
        }

        if (!process.env.BACKEND_BASE_URL) {
          throw new Error("Auth service is not configured.");
        }

        try {
          const response = await axios.post(
            `${process.env.BACKEND_BASE_URL}/auth/admin`,
            {
              email,
              password,
            }
          );

          const { token } = response.data ?? {};
          if (!token) {
            throw new Error("Login failed: token missing from response.");
          }

          const decoded = jwtDecode<CustomJwtPayload>(token);
          return {
            email: decoded.email,
            id: decoded.id,
            role: decoded.role,
            token,
          } as User;
        } catch (error) {
          if (axios.isAxiosError(error)) {
            const status = error.response?.status;
            const message =
              (error.response?.data as { message?: string } | undefined)
                ?.message ?? "Invalid email or password.";

            if (status === 400 || status === 401) {
              throw new Error(message);
            }

            throw new Error(`Authentication service error (${status ?? "unknown"}).`);
          }

          throw new Error("Authentication failed. Please try again.");
        }
      },
    }),
  ],
  pages: {
    signIn: "/signin",
    signOut: "/signin",
    error: "/signin",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.accessToken = user.token;
        token.email = user.email;
        token.id = user.id;
        token.role = user.role;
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
      return session;
    },
  },
  secret: `${process.env.SESSION_SECRET}`,
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60,
    updateAge: 1 * 24 * 60 * 60,
  },
});

export { handler as GET, handler as POST };
