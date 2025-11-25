'use client'

import OverlayTrigger from 'react-bootstrap/OverlayTrigger'
import Tooltip from 'react-bootstrap/Tooltip'
import sumBy from 'lodash/sumBy'
import styles from '@/styles/chart-data-row-fixed.module.scss'
import { formatCurrency, formatDate } from '../utils'

function firstColumnTooltipFactory (row) {
  const title = (row.reportUrl ? 'Öppna kampanjrapporten - ' : '') + row.name

  return (
    <Tooltip>{title}</Tooltip>
  )
}

function lastColumnTooltip (row, child = false) {
  if (row.measurements) {
    return (
      <OverlayTrigger overlay={<Tooltip>{row.measurements}</Tooltip>}>
        <div className={child ? styles['child-column'] : styles.column}>{row.measurements}</div>
      </OverlayTrigger>
    )
  } else {
    return <div className={child ? styles['child-column'] : styles.column}>{row.measurements}</div>
  }
}

export default function ChartData (props) {
  function handleToggle () {
    if (props.expanded) {
      props.onContract(props.data)
    } else {
      props.onExpand(props.data)
    }
  }

  const budget = sumBy(props.data.rows, it => parseFloat(it.budget) || 0)

  return (
    <div className={styles.row__wrapper}>
      <div className={styles.row}>
        <div className={`${styles.column} ${styles['column--first']}`}>
          <OverlayTrigger overlay={firstColumnTooltipFactory(props.data)}>
            <div className={styles.column__wrapper}>
              <button className={styles['column-first__dropdown-toggle']} onClick={handleToggle}>
                <svg viewBox='0 0 27 16' xmlns='http://www.w3.org/2000/svg'>
                  <path d='M2.12132 0.313721L0 2.43504L13.435 15.8701L26.8701 2.43504L24.7487 0.313721L22.6274 2.43504L13.435 11.6274L4.24264 2.43504L2.12132 0.313721Z' fill='currentColor' />
                </svg>
              </button>
              <button className={styles['column-first__modal-toggle']} onClick={props.data.reportUrl ? () => props.onModalShow(props.data) : () => {}}>
                {props.data.reportUrl && (
                  <svg viewBox='0 0 28 26' xmlns='http://www.w3.org/2000/svg'>
                    <path d='M3 23V0H0V26H26V23H3Z' fill='currentColor' />
                    <path d='M6 14.4956L14.4853 6.01032L18.7279 10.253L24.7383 4.24256L27.5668 7.07099L18.7279 15.9098L14.4853 11.6672L8.82843 17.324L6 14.4956Z' fill='currentColor' />
                  </svg>
                )}
                <span>{props.data.name.trim()}</span>
              </button>
            </div>
          </OverlayTrigger>
        </div>
        <div className={styles.column}>{formatDate(props.data.startDate)}</div>
        <div className={styles.column}>{formatDate(props.data.endDate)}</div>
        <div className={styles.column}>{formatCurrency(budget)}</div>
        {lastColumnTooltip(props.data)}
      </div>
      {props.expanded && props.data.rows.map((row) => {
        return (
          <div key={row.__id} className={styles['child-row']}>
            <div className={`${styles['child-column']} ${styles['child-column--first']} ${styles['child-column--' + row.syncSource]}`}><span>{row.name}</span></div>
            <div className={styles['child-column']}>{formatDate(row.startDate)}</div>
            <div className={styles['child-column']}>{formatDate(row.endDate)}</div>
            <div className={styles['child-column']}>{formatCurrency(row.budget || 0)}</div>
            {lastColumnTooltip(row, true)}
          </div>
        )
      })}
    </div>
  )
}
