'use client'

import styles from '@/styles/chart-footer.module.scss'

export default function ChartFooter (props) {
  return (
    <div className={styles.container}>
      <div className={styles.left} title='Hej! Här ser du en överblick över dina inbokade kampanjer. När du klickar på en kampanj ser du valda medier och tillhörande produktion. Hör gärna av dig om du har några frågor!'>
        <div className={styles.image}>
          <img alt='Sarah Sinclair' src='https://storage.googleapis.com/download/storage/v1/b/369087_rfm_assets/o/71d20ca0-452d-44f9-9237-dc2c988c5704%2Fadvisor-sarah.jpeg?generation=1692200446479064&alt=media' />
        </div>
        <div className={styles.body}>
          <div className={styles.body__title}>MEDIERÅDGIVARE</div>
          <div className={styles.body__name}>SARAH SINCLAIR</div>
          <div className={styles.body__email}><a href='mailto:sarah@adgrabber.io'>sarah@adgrabber.io</a></div>
          <div className={styles.body__phone}>0704103311</div>
        </div>
      </div>
      {props.externalDashboardUrl && (
        <div className={styles.right}>
          <a href={props.externalDashboardUrl} rel='noopener noreferrer' target='_blank'>Se övergripande dashboard</a>
        </div>
      )}
    </div>
  )
}
