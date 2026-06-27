import { getLangColor, formatNumber, timeAgo } from '../utils/helpers'
import styles from './RepoCard.module.css'

export default function RepoCard({ repo }) {
  return (
    <a
      href={repo.html_url}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.card}
      aria-label={`Repository: ${repo.name}`}
    >
      <div className={styles.top}>
        <div className={styles.nameRow}>
          <span className={styles.repoIcon}>
            {repo.fork ? '⑂' : repo.archived ? '📦' : '◻'}
          </span>
          <span className={styles.name}>{repo.name}</span>
          {repo.fork && <span className={styles.badge}>fork</span>}
          {repo.archived && <span className={styles.badgeArchived}>archived</span>}
        </div>
        {repo.stargazers_count > 0 && (
          <span className={styles.stars}>★ {formatNumber(repo.stargazers_count)}</span>
        )}
      </div>

      {repo.description && (
        <p className={styles.desc}>{repo.description}</p>
      )}

      <div className={styles.footer}>
        {repo.language && (
          <span className={styles.lang}>
            <span
              className={styles.langDot}
              style={{ background: getLangColor(repo.language) }}
            />
            {repo.language}
          </span>
        )}
        {repo.forks_count > 0 && (
          <span className={styles.stat}>⑂ {formatNumber(repo.forks_count)}</span>
        )}
        {repo.open_issues_count > 0 && (
          <span className={styles.stat}>● {repo.open_issues_count}</span>
        )}
        <span className={styles.updated}>Updated {timeAgo(repo.updated_at)}</span>
      </div>
    </a>
  )
}
