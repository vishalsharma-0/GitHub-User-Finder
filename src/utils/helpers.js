export const LANG_COLORS = {
  JavaScript:        '#f1e05a',
  TypeScript:        '#3178c6',
  Python:            '#3572A5',
  Go:                '#00ADD8',
  Rust:              '#dea584',
  Java:              '#b07219',
  Ruby:              '#701516',
  C:                 '#555555',
  'C++':             '#f34b7d',
  'C#':              '#178600',
  PHP:               '#4F5D95',
  Swift:             '#F05138',
  Kotlin:            '#7F52FF',
  Dart:              '#00B4AB',
  HTML:              '#e34c26',
  CSS:               '#563d7c',
  SCSS:              '#c6538c',
  Shell:             '#89e051',
  Vue:               '#41b883',
  Svelte:            '#ff3e00',
  'Jupyter Notebook':'#DA5B0B',
  R:                 '#198CE7',
  Scala:             '#c22d40',
  Elixir:            '#6e4a7e',
  Haskell:           '#5e5086',
  Lua:               '#000080',
  Nix:               '#7e7eff',
  Zig:               '#ec915c',
  Clojure:           '#db5855',
  OCaml:             '#3be133',
  Elm:               '#60B5CC',
}

export function getLangColor(lang) {
  return LANG_COLORS[lang] || '#8b949e'
}

export function formatNumber(n) {
  if (!n) return '0'
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + 'M'
  if (n >= 1_000)     return (n / 1_000).toFixed(1) + 'k'
  return String(n)
}

export function formatDate(iso) {
  if (!iso) return ''
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

export function timeAgo(iso) {
  if (!iso) return ''
  const diff = Date.now() - new Date(iso).getTime()
  const days = Math.floor(diff / 86400000)
  if (days === 0) return 'today'
  if (days === 1) return 'yesterday'
  if (days < 30)  return `${days}d ago`
  if (days < 365) return `${Math.floor(days / 30)}mo ago`
  return `${Math.floor(days / 365)}y ago`
}

export function joinedYear(iso) {
  if (!iso) return ''
  return new Date(iso).getFullYear()
}
