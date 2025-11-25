'use client'

import flatten from 'lodash/flatten'
import sumBy from 'lodash/sumBy'
import styles from '@/styles/chart-summary.module.scss'
import { formatCurrency } from '../utils'

export default function ChartSummary (props) {
  const isMediakop = ['', 'mediakop'].includes(props.syncSource)
  const isProduction = ['', 'production'].includes(props.syncSource)
  const rows = flatten(props.data.map(it => it.rows))
  const totalBudget = sumBy(rows, it => parseFloat(it.budget) || 0)
  const mediakopBudget = sumBy(rows.filter(it => it.syncSource === 'mediakop'), it => parseFloat(it.budget) || 0)
  const productionBudget = sumBy(rows.filter(it => it.syncSource === 'production'), it => parseFloat(it.budget) || 0)

  return (
    <div className={styles.container}>
      <div className={styles.column}><b>Årsbudget:</b><span>{formatCurrency(totalBudget)}</span></div>
      {isMediakop && (
        <div className={styles.column}><b>Planerad Mediebudget:</b><span>{formatCurrency(mediakopBudget)}</span></div>
      )}
      {isProduction && (
        <div className={styles.column}><b>Planerad Produktionsbudget:</b><span>{formatCurrency(productionBudget)}</span></div>
      )}
    </div>
  )
}
