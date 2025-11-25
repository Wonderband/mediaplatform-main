'use client'

import Modal from 'react-bootstrap/Modal'
import ModalBody from 'react-bootstrap/ModalBody'
import ModalHeader from 'react-bootstrap/ModalHeader'
import ModalTitle from 'react-bootstrap/ModalTitle'
import OverlayTrigger from 'react-bootstrap/OverlayTrigger'
import Tooltip from 'react-bootstrap/Tooltip'
import { useState } from 'react'
import ChartDataRowFixed from '@/components/chart-data-row-fixed'
import styles from '@/styles/chart-data.module.scss'
import { formatDate } from '../utils'

function daysInYear (d) {
  const year = d.getFullYear()
  return ((year % 4 === 0 && year % 100 > 0) || year % 400 === 0) ? 366 : 365
}

function dayOfYear (d) {
  const start = new Date(d.getFullYear(), 0, 0)
  const diff = (d - start) + ((start.getTimezoneOffset() - d.getTimezoneOffset()) * 60 * 1000)
  return Math.floor(diff / (1000 * 60 * 60 * 24))
}

function computeProgress (it, currentYear, child = false) {
  const startDate = new Date(it.startDate)
  const endDate = new Date(it.endDate)
  const startYear = startDate.getFullYear()
  const endYear = endDate.getFullYear()
  const days = daysInYear(startDate)
  const startDayOfYear = dayOfYear(startDate)
  const endDayOfYear = dayOfYear(endDate)

  if (startYear < currentYear && endYear > currentYear) {
    return {
      className: [styles['progress--unfinished-left'], styles['progress--unfinished-right']].join(' '),
      offset: 0,
      width: 1200
    }
  } else if (startYear !== currentYear && endYear !== currentYear) {
    return {
      className: '',
      offset: 0,
      width: 0
    }
  }

  const progress = {
    className: '',
    offset: Math.round(1200 * startDayOfYear / days),
    width: Math.round(1200 * (endDayOfYear - startDayOfYear) / days)
  }

  if (child) {
    const n = it.name.toLowerCase()

    if (n.includes('facebook') && n.includes('instagram')) {
      progress.className = styles['progress--facebook-instagram']
    } else if (n.includes('facebook')) {
      progress.className = styles['progress--facebook']
    } else if (n.includes('instagram')) {
      progress.className = styles['progress--instagram']
    } else if (n.includes('google') && n.includes('ads')) {
      progress.className = styles['progress--google-ads']
    } else if (n.includes('google')) {
      progress.className = styles['progress--google']
    } else if (n.includes('twitter')) {
      progress.className = styles['progress--twitter']
    } else if (n.includes('microsoft')) {
      progress.className = styles['progress--microsoft']
    } else if (n.includes('yahoo')) {
      progress.className = styles['progress--yahoo']
    } else if (n.includes('linkedin')) {
      progress.className = styles['progress--linkedin']
    } else if (n.includes('display') && n.includes('programmatic')) {
      progress.className = styles['progress--display-programmatic']
    } else if (n.includes('ovriga') && n.includes('fasta') && n.includes('mediekop')) {
      progress.className = styles['progress--ovriga-fasta-mediekop']
    }
  }

  if (startYear < currentYear) {
    progress.className = [progress.className, styles['progress--unfinished-left']].join(' ').trim()
    progress.offset = 0
    progress.width = 1200 * endDayOfYear / days
  } else if (endYear > currentYear) {
    progress.className = [progress.className, styles['progress--unfinished-right']].join(' ').trim()
    progress.width = 1200 - progress.offset
  }

  return progress
}

export default function ChartData (props) {
  const [modalContent, setModalContent] = useState({})
  const [showModal, setShowModal] = useState(false)

  function handleModalClose () {
    setModalContent({})
    setShowModal(false)
  }

  function handleModalShow (row) {
    setModalContent(row)
    setShowModal(true)
  }

  return (
    <div className={styles.container}>
      <div className={styles.left}>
        <div className={styles.header}>
          <div className={`${styles.header__column} ${styles['header__column--first']}`} />
          <div className={styles.header__column}>Start</div>
          <div className={styles.header__column}>Slut</div>
          <div className={styles.header__column}>Budget</div>
          <div className={styles.header__column}>Mätvärden</div>
        </div>
        {props.data.map((row) => {
          return (
            <ChartDataRowFixed
              key={row.__id}
              data={row}
              expanded={props.expandedRows.includes(row.__id)}
              onContract={props.onRowContract}
              onExpand={props.onRowExpand}
              onModalShow={handleModalShow}
            />
          )
        })}
      </div>
      <div className={styles.right}>
        <div className={styles.right__wrapper}>
          <div className={styles.header}>
            <div className={styles.header__column}>Jan</div>
            <div className={styles.header__column}>Feb</div>
            <div className={styles.header__column}>Mar</div>
            <div className={styles.header__column}>Apr</div>
            <div className={styles.header__column}>May</div>
            <div className={styles.header__column}>Jun</div>
            <div className={styles.header__column}>Jul</div>
            <div className={styles.header__column}>Aug</div>
            <div className={styles.header__column}>Sep</div>
            <div className={styles.header__column}>Oct</div>
            <div className={styles.header__column}>Nov</div>
            <div className={styles.header__column}>Dec</div>
          </div>
          {props.data.map((row) => {
            const progress = computeProgress(row, props.year)

            return (
              <div key={row.__id} className={styles['row-right__wrapper']}>
                <div className={styles['row-right']}>
                  <OverlayTrigger overlay={<Tooltip>{formatDate(row.startDate)} - {formatDate(row.endDate)}</Tooltip>}>
                    <div
                      className={`${styles.progress} ${progress.className}`}
                      style={{ left: `${progress.offset}px`, width: `${progress.width}px` }}
                    />
                  </OverlayTrigger>
                  <div className={styles.right__column} />
                  <div className={styles.right__column} />
                  <div className={styles.right__column} />
                  <div className={styles.right__column} />
                  <div className={styles.right__column} />
                  <div className={styles.right__column} />
                  <div className={styles.right__column} />
                  <div className={styles.right__column} />
                  <div className={styles.right__column} />
                  <div className={styles.right__column} />
                  <div className={styles.right__column} />
                  <div className={styles.right__column} />
                </div>
                {props.expandedRows.includes(row.__id) && row.rows.map((row) => {
                  const progress = computeProgress(row, props.year, true)

                  return (
                    <div key={row.__id} className={styles['row-right']}>
                      <OverlayTrigger overlay={<Tooltip>{formatDate(row.startDate)} - {formatDate(row.endDate)}</Tooltip>}>
                        <div
                          className={`${styles.progress} ${progress.className}`}
                          style={{ left: `${progress.offset}px`, width: `${progress.width}px` }}
                        />
                      </OverlayTrigger>
                      <div className={styles.right__column} />
                      <div className={styles.right__column} />
                      <div className={styles.right__column} />
                      <div className={styles.right__column} />
                      <div className={styles.right__column} />
                      <div className={styles.right__column} />
                      <div className={styles.right__column} />
                      <div className={styles.right__column} />
                      <div className={styles.right__column} />
                      <div className={styles.right__column} />
                      <div className={styles.right__column} />
                      <div className={styles.right__column} />
                    </div>
                  )
                })}
              </div>
            )
          })}
        </div>
      </div>
      <Modal show={showModal} onHide={handleModalClose}>
        <ModalHeader closeButton>
          <ModalTitle>{modalContent.name}</ModalTitle>
        </ModalHeader>
        <ModalBody>
          <p>
            <b>Mål:</b>&nbsp;{modalContent.goal}
          </p>
          <p>
            <b>Målgrupp:</b>&nbsp;{modalContent.targetGroup}
          </p>
          <p>
            <a href={modalContent.reportUrl} rel='noopener noreferrer' target='_blank'>
              <svg width='16' viewBox='0 0 28 26' xmlns='http://www.w3.org/2000/svg'>
                <path d='M3 23V0H0V26H26V23H3Z' fill='currentColor' />
                <path d='M6 14.4956L14.4853 6.01032L18.7279 10.253L24.7383 4.24256L27.5668 7.07099L18.7279 15.9098L14.4853 11.6672L8.82843 17.324L6 14.4956Z' fill='currentColor' />
              </svg>
              &nbsp;Öppna kampanjrapporten
            </a>
          </p>
        </ModalBody>
      </Modal>
    </div>
  )
}
