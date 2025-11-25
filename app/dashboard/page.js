import { getServerSession } from 'next-auth'
import Chart from '@/components/chart'
import NavBar from '@/components/navbar'
import airtable from '../../airtable'
import styles from './styles.module.scss'
import { authOptions } from '../api/auth/[...nextauth]/route'

export default async function Page ({ searchParams }) {
  const session = await getServerSession(authOptions)
  const year = parseInt(searchParams?.year ?? new Date().getFullYear().toString())

  const [records, userData] = await Promise.all([
    airtable.findCampaignsByUserAndYear(session.user, year),
    airtable.findUserByPk(session.user.__id)
  ])

  return (
    <div className={styles.container}>
      <NavBar />
      <div className={styles.chart}>
        <Chart data={records} year={year} externalDashboardUrl={userData.externalDashboardUrl} />
      </div>
      <div className={styles.footer}>аdgrabber.io</div>
    </div>
  )
}
