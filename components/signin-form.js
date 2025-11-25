'use client'

import Alert from 'react-bootstrap/Alert'
import Image from 'next/image'
import { signIn } from 'next-auth/react'
import { useSearchParams } from 'next/navigation'
import { useState } from 'react'
import authSignInBgSrc from '@/public/auth-signin-bg.jpg'
import logoLongSrc from '@/public/logo-long.svg'
import styles from '@/styles/signin-form.module.scss'

export default function SignInForm () {
  const searchParams = useSearchParams()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  async function handleSubmit (e) {
    e.preventDefault()
    await signIn('credentials', { email, password })
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.left}>
        <Image
          alt='Adgrabber Portal'
          fill
          src={authSignInBgSrc}
          style={{ objectFit: 'cover' }}
        />
        <div className={styles.left__headline}>Adgrabber Portal</div>
      </div>
      <div className={styles.right}>
        <div className={styles.right__logo}>
          <Image
            alt='Adgrabber Portal'
            className={styles['right__logo-svg']}
            height='27'
            src={logoLongSrc}
            width='152'
          />
        </div>
        <div className={styles.right__headline}>Welcome</div>
        <div className={styles.right__subtitle}>Enter your details to view your campaign and media plan.</div>
        {searchParams.get('error') && (
          <Alert className='w-100' variant='danger'>An error occurred</Alert>
        )}
        <form className={styles.form} onSubmit={handleSubmit}>
          <label className={styles.label} htmlFor='email'>Email</label>
          <input
            id='email'
            className={styles.input}
            onChange={e => setEmail(e.target.value)}
            required
            type='email'
            value={email}
          />
          <label className={styles.label} htmlFor='password'>Password</label>
          <input
            id='password'
            className={styles.input}
            onChange={e => setPassword(e.target.value)}
            required
            type='password'
            value={password}
          />
          <button className={styles.button} type='submit'>Login</button>
        </form>
      </div>
    </div>
  )
}
