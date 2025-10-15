import NextAuth from "next-auth"
import GoogleProvider from "next-auth/providers/google"

const handler = NextAuth({
  // @ts-expect-error - Async adapter
  adapter: async () => {
    const { PrismaAdapter } = await import("@next-auth/prisma-adapter")
    const prisma = (await import("@/lib/prisma")).default
    return PrismaAdapter(prisma)
  },
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
})

export { handler as GET, handler as POST }
