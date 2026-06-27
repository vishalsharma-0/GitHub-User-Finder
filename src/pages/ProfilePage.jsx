import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { useGitHub } from '../context/GitHubContext'
import RepoCard from '../components/RepoCard'
import StatCard from '../components/StatCard'
import LanguageBar from '../components/LanguageBar'
import { SkeletonProfile } from '../components/Skeleton'
import { formatDate, joinedYear } from '../utils/helpers'
import styles from './ProfilePage.module.css'

const SORT_OPTIONS = [
  { value: 'updated', label: 'Recently updated' },
  { value: 'stars',   label: 'Most stars' },
  { value: 'forks',   label: 'Most forks' },
  { value: 'name',    label: 'Name A–Z' },
]

export default function ProfilePage() {
  const { username } = useParams()
  const navigate = useNavigate()
  const { fetchUser, fetchRepos, addRecent } = useGitHub()

  const [user, setUser] = useState(null)
  const [repos, setRepos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [sort, setSort] = useState('updated')
  const [langFilter, setLangFilter] = useState('all')
  const [showForks, setShowForks] = useState(false)
  const [tab, setTab] = useState('repos')
  const [repoSearch, setRepoSearch] = useState('')

  useEffect(() => {
    if (!username) return
    setLoading(true); setError('')
    setUser(null); setRepos([])
    setSort('updated'); setLangFilter('all'); setRepoSearch('')

    Promise.all([fetchUser(username), fetchRepos(username)])
      .then(([u, r]) => {
        setUser(u)
        setRepos(r)
        addRecent(username)
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [username])

  if (loading) return (
    <main className={styles.page}>
      <div className={styles.container}>
        <SkeletonProfile />
      </div>
    </main>
  )

  if (error) return (
    <main className={styles.page}>
      <div className={styles.container}>
        <div className={styles.errorBox}>
          <div className={styles.errorCode}>404</div>
          <p className={styles.errorMsg}>{error}</p>
          <p className={styles.errorSub}>No GitHub user found for <strong>@{username}</strong></p>
          <Link to="/" className={styles.backBtn}>← Back to search</Link>
        </div>
      </div>
    </main>
  )

  // Filtering & sorting
  const languages = [...new Set(repos.map(r => r.language).filter(Boolean))].sort()

  const filtered = repos
    .filter(r => !r.fork || showForks)
    .filter(r => langFilter === 'all' || r.language === langFilter)
    .filter(r => !repoSearch || r.name.toLowerCase().includes(repoSearch.toLowerCase()))
    .sort((a, b) => {
      if (sort === 'stars')   return b.stargazers_count - a.stargazers_count
      if (sort === 'forks')   return b.forks_count - a.forks_count
      if (sort === 'name')    return a.name.localeCompare(b.name)
      return new Date(b.updated_at) - new Date(a.updated_at)
    })

  const ownRepos  = repos.filter(r => !r.fork)
  const totalStars = repos.reduce((acc, r) => acc + r.stargazers_count, 0)

  return (
    <main className={styles.page}>
      {/* Banner gradient */}
      <div className={styles.banner} aria-hidden="true" />

      <div className={styles.container}>
        <div className={styles.backRow}>
          <button className={styles.backBtn} onClick={() => navigate(-1)}>
            ← Back
          </button>
        </div>

        <div className={styles.grid}>
          {/* ── Sidebar ── */}
          <aside className={styles.sidebar}>
            <div className={styles.avatarWrap}>
              <img
                className={styles.avatar}
                src={user.avatar_url}
                alt={`${user.login}'s avatar`}
                loading="lazy"
              />
              <div className={styles.avatarGlow} aria-hidden="true" />
            </div>

            <h1 className={styles.name}>{user.name || user.login}</h1>
            <p className={styles.login}>
              <span className={styles.loginAt}>@</span>{user.login}
            </p>

            {user.bio && <p className={styles.bio}>{user.bio}</p>}

            <a
              href={user.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.ghBtn}
            >
              <GHIcon /> View on GitHub
            </a>

            <div className={styles.metaList}>
              {user.company && (
                <MetaRow icon="🏢" text={user.company} />
              )}
              {user.location && (
                <MetaRow icon="📍" text={user.location} />
              )}
              {user.email && (
                <MetaRow icon="✉" text={<a href={`mailto:${user.email}`} className={styles.metaLink}>{user.email}</a>} />
              )}
              {user.blog && (
                <MetaRow icon="🔗" text={
                  <a
                    href={user.blog.startsWith('http') ? user.blog : `https://${user.blog}`}
                    target="_blank" rel="noopener noreferrer"
                    className={styles.metaLink}
                  >
                    {user.blog.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                  </a>
                } />
              )}
              {user.twitter_username && (
                <MetaRow icon="𝕏" text={
                  <a
                    href={`https://twitter.com/${user.twitter_username}`}
                    target="_blank" rel="noopener noreferrer"
                    className={styles.metaLink}
                  >
                    @{user.twitter_username}
                  </a>
                } />
              )}
              <MetaRow icon="📅" text={`Joined ${joinedYear(user.created_at)}`} />
            </div>
          </aside>

          {/* ── Main ── */}
          <div className={styles.main}>
            {/* Stats row */}
            <div className={styles.statsGrid}>
              <StatCard icon="📦" label="Repos" value={user.public_repos} />
              <StatCard icon="★"  label="Stars" value={totalStars} accent />
              <StatCard icon="👥" label="Followers" value={user.followers} />
              <StatCard icon="👣" label="Following" value={user.following} />
              <StatCard icon="🗃" label="Gists" value={user.public_gists} />
            </div>

            {/* Language breakdown */}
            {ownRepos.length > 0 && (
              <div className={styles.section}>
                <p className={styles.sectionLabel}>// language breakdown</p>
                <LanguageBar repos={ownRepos} />
              </div>
            )}

            {/* Tabs */}
            <div className={styles.tabs}>
              <button
                className={`${styles.tab} ${tab === 'repos' ? styles.tabActive : ''}`}
                onClick={() => setTab('repos')}
              >
                Repositories
                <span className={styles.tabCount}>{user.public_repos}</span>
              </button>
            </div>

            {/* Filters */}
            <div className={styles.filters}>
              <input
                className={styles.repoSearch}
                placeholder="Filter repositories…"
                value={repoSearch}
                onChange={e => setRepoSearch(e.target.value)}
                aria-label="Filter repositories"
              />
              <select
                className={styles.select}
                value={langFilter}
                onChange={e => setLangFilter(e.target.value)}
                aria-label="Filter by language"
              >
                <option value="all">All languages</option>
                {languages.map(l => <option key={l} value={l}>{l}</option>)}
              </select>
              <select
                className={styles.select}
                value={sort}
                onChange={e => setSort(e.target.value)}
                aria-label="Sort repositories"
              >
                {SORT_OPTIONS.map(o => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
              <label className={styles.toggle}>
                <input
                  type="checkbox"
                  checked={showForks}
                  onChange={e => setShowForks(e.target.checked)}
                  aria-label="Show forks"
                />
                <span className={styles.toggleLabel}>Show forks</span>
              </label>
            </div>

            {/* Results count */}
            <p className={styles.resultCount}>
              Showing <strong>{filtered.length}</strong> of <strong>{repos.length}</strong> repositories
            </p>

            {/* Repo list */}
            <div className={styles.repoList}>
              {filtered.length === 0
                ? (
                  <div className={styles.empty}>
                    <span className={styles.emptyIcon}>◻</span>
                    <p>No repositories match your filters.</p>
                  </div>
                )
                : filtered.map((repo, i) => (
                  <div key={repo.id} style={{ animationDelay: `${i * 30}ms` }}>
                    <RepoCard repo={repo} />
                  </div>
                ))
              }
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

function MetaRow({ icon, text }) {
  return (
    <div className={styles.metaRow}>
      <span className={styles.metaIcon}>{icon}</span>
      <span className={styles.metaText}>{text}</span>
    </div>
  )
}

function GHIcon() {
  return (
    <svg height="15" width="15" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38
        0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52
        -.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2
        -3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64
        -.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82
        1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2
        0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/>
    </svg>
  )
}
