'use client'

import groupBy from 'lodash/groupBy'
import upperFirst from 'lodash/upperFirst'
import styles from '@/styles/chart-filters.module.scss'

export default function ChartFilters (props) {
  const mediaTypes = groupBy(props.dataRows, 'name')
  const syncSources = groupBy(props.dataRows, 'syncSource')

  const mediaTypeOptions = Object.keys(mediaTypes).sort().map((value) => {
    return {
      label: `${value} (${mediaTypes[value].length})`,
      value
    }
  })

  const syncSourceOptions = Object.keys(syncSources).sort().map((value) => {
    return {
      label: `${upperFirst(value)} (${syncSources[value].length})`,
      value
    }
  })

  return (
    <div className={styles.container}>
      <div className={styles['left-container']}>
        <select
          className={styles.select}
          disabled={props.loading}
          onChange={e => props.onSyncSourceChange(e.target.value)}
          value={props.syncSource}
        >
          <option value=''>All</option>
          {syncSourceOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
        </select>
        <select
          className={styles.select}
          disabled={props.loading}
          onChange={e => props.onMediaTypeChange(e.target.value)}
          value={props.mediaType}
        >
          <option value=''>Alla produkter</option>
          {mediaTypeOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
        </select>
      </div>
      <div className={styles['year-filter']}>
        <button
          className={styles['year-filter__action']}
          disabled={props.loading}
          onClick={() => props.onYearChange(props.year - 1)}
        >
          <svg viewBox='0 0 16 27' xmlns='http://www.w3.org/2000/svg'>
            <path d='M15.5566 2.12156L13.4353 0.000244141L0.000290871 13.4353L13.4353 26.8703L15.5566 24.749L13.4353 22.6277L4.24293 13.4353L13.4353 4.24289L15.5566 2.12156Z' fill='currentColor' />
          </svg>
        </button>
        <div className={styles['year-filter__text']}>{props.year}</div>
        <button
          className={styles['year-filter__action']}
          disabled={props.loading}
          onClick={() => props.onYearChange(props.year + 1)}
        >
          <svg viewBox='0 0 16 27' xmlns='http://www.w3.org/2000/svg'>
            <path d='M0 24.7488L2.12132 26.8701L15.5563 13.4351L2.12132 5.91278e-05L0 2.12138L2.12132 4.2427L11.3137 13.4351L2.12132 22.6275L0 24.7488Z' fill='currentColor' />
          </svg>
        </button>
      </div>
    </div>
  )
}
