'use client'

import flatten from 'lodash/flatten'
import { useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import ChartData from './chart-data'
import ChartFilters from './chart-filters'
import ChartFooter from './chart-footer'
import ChartSummary from './chart-summary'
import styles from '@/styles/chart.module.scss'

export default function Chart (props) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [expandedRows, setExpandedRows] = useState([])
  const [loading, setLoading] = useState(false)
  const [mediaType, setMediaType] = useState('')
  const [syncSource, setSyncSource] = useState('')

  useEffect(() => {
    setLoading(false)
  }, [searchParams])

  function handleRowContract (row) {
    setExpandedRows(expandedRows.filter(it => it !== row.__id))
  }

  function handleRowExpand (row) {
    setExpandedRows([...expandedRows, row.__id])
  }

  function handleYearChange (value) {
    setLoading(true)
    router.push(`/dashboard?year=${value}`)
  }

  const dataAfterSyncSourceFilter = syncSource === ''
    ? props.data
    : props.data.map((item) => {
      return {
        ...item,
        rows: item.rows.filter(it => it.syncSource === syncSource)
      }
    })

  const dataAfterMediaTypeFilter = mediaType === ''
    ? dataAfterSyncSourceFilter
    : dataAfterSyncSourceFilter.map((item) => {
      return {
        ...item,
        rows: item.rows.filter(it => it.name === mediaType)
      }
    })

  const actualData = dataAfterMediaTypeFilter.filter(it => it.rows && it.rows.length > 0)

  return (
    <div className={styles.container}>
      <ChartSummary
        data={actualData}
        syncSource={syncSource}
      />
      <ChartFilters
        dataRows={flatten(props.data.map(it => it.rows))}
        loading={loading}
        mediaType={mediaType}
        onMediaTypeChange={setMediaType}
        onSyncSourceChange={setSyncSource}
        onYearChange={handleYearChange}
        syncSource={syncSource}
        year={props.year}
      />
      <ChartData
        expandedRows={expandedRows}
        data={actualData}
        onRowContract={handleRowContract}
        onRowExpand={handleRowExpand}
        year={props.year}
      />
      <ChartFooter externalDashboardUrl={props.externalDashboardUrl} />
    </div>
  )
}
