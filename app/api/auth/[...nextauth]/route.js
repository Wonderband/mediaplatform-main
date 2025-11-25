import CredentialsProvider from 'next-auth/providers/credentials'
import NextAuth from 'next-auth'
import isEmail from 'validator/lib/isEmail'
import isLength from 'validator/lib/isLength'
import { compare } from 'bcrypt'
import airtable from '../../../../airtable'

export const authOptions = {
  pages: {
    signIn: '/signin'
  },
  callbacks: {
    jwt: ({ token, user }) => {
      if (user) {
        token.__id = user.__id
      }

      return token
    },
    session: ({ session, token }) => {
      session.user.__id = token.__id
      return session
    }
  },
  providers: [
    CredentialsProvider({
      name: 'Airtable',
      credentials: {
        email: { label: 'Email', type: 'text' },
        password: { label: 'Password', type: 'password' }
      },
      authorize: async (credentials) => {
        if (
          !isEmail(credentials.email) ||
          !isLength(credentials.password, { min: 6 })
        ) {
          return null
        }

        const user = await airtable.findUserByEmail(credentials.email)

        if (user === null) {
          return null
        }

        const passwordsMatch = await compare(credentials.password, user.passwordHash)
        return passwordsMatch ? user : null
      }
    })
  ]
}

const handler = NextAuth(authOptions)
export { handler as GET, handler as POST }
