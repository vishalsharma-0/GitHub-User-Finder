import { formatNumber } from '../utils/helpers'
import styles from './StatCard.module.css'

export default function StatCard({ icon, label, value, accent }) {
  return (
    <div className={`${styles.card} ${accent ? styles.accent : ''}`}>
      <span className={styles.icon}>{icon}</span>
      <span className={styles.value}>{formatNumber(value)}</span>
      <span className={styles.label}>{label}</span>
    </div>
  )
}
