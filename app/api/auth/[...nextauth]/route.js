import NextAuth from "next-auth";
import GitHubProvider from "next-auth/providers/github";
import mongoose from "mongoose";
import User from "@/models/User";
import connectDB from "@/db/connectDB";

const handler = NextAuth({
  providers: [
    GitHubProvider({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET,
    }),
  ],
  callbacks: {
    async signIn({ user, account }) {
      try {
        if (account.provider === "github") {
          await connectDB();

          const currentUser = await User.findOne({
            email: user.email,
          });

          if (!currentUser) {
            await User.create({
              email: user.email,
              name: user.name,
              username: user.email.split("@")[0],
            });
          }

          return true;
        }
      } catch (error) {
        return false;
      }
    },

    async session({ session }) {
      try {
        await connectDB();

        const dbUser = await User.findOne({
          email: session.user.email,
        });

        if (dbUser) {
          session.user.username = dbUser.username;
        }

        return session;
      } catch (error) {
        return session;
      }
    },
  },
});

export { handler as GET, handler as POST };
