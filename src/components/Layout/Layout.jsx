import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import styled from 'styled-components'
import Sidebar from '../Sidebar/Sidebar'
import './Layout.css'

const LayoutContainer = styled.div`
  display: flex;
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
`

const Header = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 60px;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  z-index: 1000;
  backdrop-filter: blur(10px);
`

const Logo = styled.h1`
  color: #fff;
  font-size: 24px;
  font-weight: bold;
  margin: 0;
`

const Nav = styled.nav`
  display: flex;
  gap: 20px;
`

const NavLink = styled(Link)`
  color: ${props => props.active ? '#ffd700' : '#fff'};
  text-decoration: none;
  font-weight: ${props => props.active ? 'bold' : 'normal'};
  padding: 8px 16px;
  border-radius: 4px;
  transition: all 0.3s;

  &:hover {
    background: rgba(255, 255, 255, 0.1);
    color: #ffd700;
  }
`

const MainContent = styled.main`
  flex: 1;
  margin-left: ${props => props.sidebarOpen ? '250px' : '0'};
  margin-top: 60px;
  padding: 20px;
  transition: margin-left 0.3s;
`

function Layout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()

  return (
    <LayoutContainer>
      <Header>
        <Logo>🎮 Strikers 1945 포트맨</Logo>
        <Nav>
          <NavLink to="/" active={location.pathname === '/' ? 1 : 0}>
            게임
          </NavLink>
          <NavLink to="/dashboard" active={location.pathname === '/dashboard' ? 1 : 0}>
            대시보드
          </NavLink>
          <NavLink to="/leaderboard" active={location.pathname === '/leaderboard' ? 1 : 0}>
            리더보드
          </NavLink>
        </Nav>
      </Header>
      <Sidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />
      <MainContent sidebarOpen={sidebarOpen}>
        {children}
      </MainContent>
    </LayoutContainer>
  )
}

export default Layout

