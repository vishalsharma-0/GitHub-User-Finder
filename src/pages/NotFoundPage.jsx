import { Link } from 'react-router-dom'
import styles from './NotFoundPage.module.css'

export default function NotFoundPage() {
  return (
    <main className={styles.page}>
      <div className={styles.box}>
        <div className={styles.code}>404</div>
        <h1 className={styles.title}>Page not found</h1>
        <p className={styles.sub}>This route doesn't exist. Head back and search for a developer.</p>
        <Link to="/" className={styles.btn}>← Back to search</Link>
      </div>
    </main>
  )
}
