import NextAuth from "next-auth"
import GitHubProvider from "next-auth/providers/github"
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
    async signIn({ user, account, profile, email, credentials }) {
      if (account.provider === "github") {
        await connectDB()
        const currentUser = await User.findOne({ email: user.email })
        // If the user doesn't exist, create a new user
        if (!currentUser) {
          const newUser = new User({
            email: user.email,
            name: user.name,
            username: user.email.split("@")[0]
          })
          await newUser.save()
        }
       
        return true
      }
    }, async session({ session, user, token }) {
      
      const dbUser = await User.findOne({ email: session.user.email })
      session.user.username = dbUser.username
      return session
    }
  }
},)

export { handler as GET, handler as POST }