import { Routes, Route } from 'react-router-dom'
import { GitHubProvider } from './context/GitHubContext'
import Header from './components/Header'
import HomePage from './pages/HomePage'
import ProfilePage from './pages/ProfilePage'
import NotFoundPage from './pages/NotFoundPage'

export default function App() {
  return (
    <GitHubProvider>
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Header />
        <Routes>
          <Route path="/"              element={<HomePage />} />
          <Route path="/user/:username" element={<ProfilePage />} />
          <Route path="*"              element={<NotFoundPage />} />
        </Routes>
      </div>
    </GitHubProvider>
  )
}
