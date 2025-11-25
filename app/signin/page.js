import { getServerSession } from 'next-auth/next'
import { redirect } from 'next/navigation'
import SignInForm from '@/components/signin-form'
import styles from './styles.module.scss'
import { authOptions } from '../api/auth/[...nextauth]/route'

export default async function Page () {
  const session = await getServerSession(authOptions)

  if (session) {
    return redirect('/dashboard')
  }

  return (
    <div className={styles.container}>
      <SignInForm />
    </div>
  )
}
