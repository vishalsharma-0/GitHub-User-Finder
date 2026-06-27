import { getLangColor } from '../utils/helpers'
import styles from './LanguageBar.module.css'

export default function LanguageBar({ repos }) {
  const counts = {}
  repos.forEach(r => {
    if (r.language) counts[r.language] = (counts[r.language] || 0) + 1
  })

  const total = Object.values(counts).reduce((a, b) => a + b, 0)
  if (total === 0) return null

  const sorted = Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)

  return (
    <div className={styles.wrap}>
      <div className={styles.bar}>
        {sorted.map(([lang, count]) => (
          <div
            key={lang}
            className={styles.segment}
            style={{
              width: `${(count / total) * 100}%`,
              background: getLangColor(lang),
            }}
            title={`${lang}: ${Math.round((count / total) * 100)}%`}
          />
        ))}
      </div>
      <div className={styles.legend}>
        {sorted.map(([lang, count]) => (
          <span key={lang} className={styles.legendItem}>
            <span className={styles.dot} style={{ background: getLangColor(lang) }} />
            <span className={styles.langName}>{lang}</span>
            <span className={styles.pct}>{Math.round((count / total) * 100)}%</span>
          </span>
        ))}
      </div>
    </div>
  )
}
