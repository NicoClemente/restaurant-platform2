import "server-only";

import { PrismaAdapter } from "@auth/prisma-adapter";
import bcrypt from "bcryptjs";
import { type NextAuthConfig } from "next-auth";
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

import { prisma } from "@/db";
import { env } from "@/lib/env";

type RestaurantUserWithRole = {
  restaurantId: string;
  isOwner: boolean;
  role: {
    key: string;
    permissions: Array<{ permission: { key: string } }>;
  };
};

const authConfig: NextAuthConfig = {
  adapter: PrismaAdapter(prisma),
  session: { strategy: "jwt" },
  secret: env.NEXTAUTH_SECRET,
  pages: {
    signIn: "/staff/login",
  },
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const email = credentials?.email?.toString().toLowerCase().trim();
        const password = credentials?.password?.toString() ?? "";

        if (!email || !password) return null;

        const user = await prisma.user.findUnique({
          where: { email },
        });

        if (!user?.passwordHash) return null;

        const valid = await bcrypt.compare(password, user.passwordHash);
        if (!valid) return null;

        return { id: user.id, email: user.email, name: user.name };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user?.id) {
        token.sub = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      if (!session.user) return session;
      const userId = token?.sub;
      if (!userId) return session;

      const staff = await prisma.restaurantUser.findMany({
        where: { userId },
        include: {
          role: {
            include: {
              permissions: { include: { permission: true } },
            },
          },
        },
      });

      session.user.id = userId;
      session.user.restaurants = (staff as RestaurantUserWithRole[]).map(
        (record) => ({
          restaurantId: record.restaurantId,
          role: record.role.key,
          permissions: record.role.permissions.map((p) => p.permission.key),
          isOwner: record.isOwner,
        })
      );

      return session;
    },
    authorized({ auth, request }) {
      const { pathname } = request.nextUrl;
      const isStaffArea =
        pathname.startsWith("/admin") ||
        pathname.startsWith("/kitchen") ||
        pathname.startsWith("/staff");
      if (!isStaffArea) return true;
      return Boolean(auth?.user);
    },
  },
};

export const { handlers, auth, signIn, signOut } = NextAuth(authConfig);
export { authConfig };
