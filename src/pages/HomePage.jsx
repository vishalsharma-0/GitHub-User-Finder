import { useState, useRef, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useGitHub } from '../context/GitHubContext'
import styles from './HomePage.module.css'

const FEATURED = ['torvalds', 'gaearon', 'sindresorhus', 'kentcdodds', 'yyx990803', 'tj']

const TAGLINES = [
  'find any developer.',
  'explore any repo.',
  'discover any profile.',
]

export default function HomePage() {
  const [q, setQ] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [taglineIdx, setTaglineIdx] = useState(0)
  const navigate = useNavigate()
  const { fetchUser, recentSearches, addRecent, clearRecents } = useGitHub()
  const inputRef = useRef(null)

  useEffect(() => {
    inputRef.current?.focus()
    const interval = setInterval(() => {
      setTaglineIdx(i => (i + 1) % TAGLINES.length)
    }, 2800)
    return () => clearInterval(interval)
  }, [])

  async function handleSubmit(e) {
    e.preventDefault()
    const username = q.trim()
    if (!username) return
    setError(''); setLoading(true)
    try {
      await fetchUser(username)
      addRecent(username)
      navigate(`/user/${username}`)
    } catch (err) {
      setError(err.message)
      setLoading(false)
    }
  }

  return (
    <main className={styles.main}>
      {/* Ambient glow orbs */}
      <div className={styles.orb1} aria-hidden="true" />
      <div className={styles.orb2} aria-hidden="true" />

      <div className={styles.hero}>
        <div className={styles.eyebrow}>
          <span className={styles.eyebrowDot} />
          GitHub User Finder
        </div>

        <h1 className={styles.title}>
          One search to
          <br />
          <span className={styles.titleAccent} key={taglineIdx}>
            {TAGLINES[taglineIdx]}
          </span>
        </h1>

        <p className={styles.subtitle}>
          Search any GitHub username — instantly explore their repos,
          follower count, bio, languages, and full profile.
        </p>

        {/* Terminal search box */}
        <div className={styles.terminal}>
          <div className={styles.terminalBar}>
            <span className={styles.dot} style={{ background: '#ff5f57' }} />
            <span className={styles.dot} style={{ background: '#febc2e' }} />
            <span className={styles.dot} style={{ background: '#28c840' }} />
            <span className={styles.terminalTitle}>devlookup — bash</span>
          </div>
          <div className={styles.terminalBody}>
            <div className={styles.promptLine}>
              <span className={styles.ps1}>❯</span>
              <span className={styles.cmd}>gh lookup</span>
            </div>
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.inputRow}>
                <span className={styles.arrow}>$</span>
                <input
                  ref={inputRef}
                  className={styles.terminalInput}
                  value={q}
                  onChange={e => { setQ(e.target.value); setError('') }}
                  placeholder="username"
                  autoComplete="off"
                  spellCheck={false}
                  aria-label="Enter GitHub username"
                />
                {!q && <span className={styles.cursor} aria-hidden="true" />}
              </div>

              {error && (
                <div className={styles.errorLine} role="alert">
                  <span className={styles.errorIcon}>✗</span> {error}
                </div>
              )}

              <button
                type="submit"
                className={styles.submitBtn}
                disabled={loading || !q.trim()}
              >
                {loading
                  ? <><span className={styles.spinnerSmall} /> resolving…</>
                  : '→ look up user'
                }
              </button>
            </form>
          </div>
        </div>

        {/* Featured */}
        <div className={styles.section}>
          <p className={styles.sectionLabel}>// featured devs</p>
          <div className={styles.chips}>
            {FEATURED.map(u => (
              <Link key={u} to={`/user/${u}`} className={styles.chip}>
                @{u}
              </Link>
            ))}
          </div>
        </div>

        {/* Recent searches */}
        {recentSearches.length > 0 && (
          <div className={styles.section}>
            <div className={styles.sectionHeader}>
              <p className={styles.sectionLabel}>// recent</p>
              <button className={styles.clearBtn} onClick={clearRecents}>clear</button>
            </div>
            <div className={styles.chips}>
              {recentSearches.map(u => (
                <Link key={u} to={`/user/${u}`} className={`${styles.chip} ${styles.chipRecent}`}>
                  @{u}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
