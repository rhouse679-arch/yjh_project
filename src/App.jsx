import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import GamePage from './pages/GamePage/GamePage'
import DashboardPage from './pages/DashboardPage/DashboardPage'
import LeaderboardPage from './pages/LeaderboardPage/LeaderboardPage'
import './App.css'

function App() {
  return (
    <div className="App">
      <Layout>
        <Routes>
          <Route path="/" element={<GamePage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/leaderboard" element={<LeaderboardPage />} />
        </Routes>
      </Layout>
    </div>
  )
}

export default App

