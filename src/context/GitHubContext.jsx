import { createContext, useContext, useState, useCallback } from 'react'

const GitHubContext = createContext(null)

const BASE = 'https://api.github.com'

async function apiFetch(url) {
  const res = await fetch(BASE + url)
  if (!res.ok) {
    if (res.status === 404) throw new Error('User not found')
    if (res.status === 403) throw new Error('Rate limit reached — try again in a minute')
    throw new Error(`GitHub error ${res.status}`)
  }
  return res.json()
}

export function GitHubProvider({ children }) {
  const [cache, setCache] = useState({})
  const [recentSearches, setRecentSearches] = useState(() => {
    try { return JSON.parse(localStorage.getItem('gh_recents') || '[]') } catch { return [] }
  })

  const set = useCallback((key, val) => setCache(c => ({ ...c, [key]: val })), [])

  const fetchUser = useCallback(async (username) => {
    const key = `user:${username.toLowerCase()}`
    if (cache[key]) return cache[key]
    const data = await apiFetch(`/users/${username}`)
    set(key, data)
    return data
  }, [cache, set])

  const fetchRepos = useCallback(async (username) => {
    const key = `repos:${username.toLowerCase()}`
    if (cache[key]) return cache[key]
    const data = await apiFetch(`/users/${username}/repos?per_page=100&sort=updated`)
    set(key, data)
    return data
  }, [cache, set])

  const fetchFollowers = useCallback(async (username) => {
    const key = `followers:${username.toLowerCase()}`
    if (cache[key]) return cache[key]
    const data = await apiFetch(`/users/${username}/followers?per_page=9`)
    set(key, data)
    return data
  }, [cache, set])

  const addRecent = useCallback((username) => {
    setRecentSearches(prev => {
      const next = [username, ...prev.filter(u => u.toLowerCase() !== username.toLowerCase())].slice(0, 8)
      localStorage.setItem('gh_recents', JSON.stringify(next))
      return next
    })
  }, [])

  const clearRecents = useCallback(() => {
    setRecentSearches([])
    localStorage.removeItem('gh_recents')
  }, [])

  return (
    <GitHubContext.Provider value={{ fetchUser, fetchRepos, fetchFollowers, recentSearches, addRecent, clearRecents }}>
      {children}
    </GitHubContext.Provider>
  )
}

export function useGitHub() {
  const ctx = useContext(GitHubContext)
  if (!ctx) throw new Error('useGitHub must be used inside GitHubProvider')
  return ctx
}
