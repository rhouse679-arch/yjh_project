import styled from 'styled-components'
import './Sidebar.css'

const SidebarContainer = styled.aside`
  position: fixed;
  left: 0;
  top: 60px;
  width: 250px;
  height: calc(100vh - 60px);
  background: rgba(0, 0, 0, 0.9);
  transform: translateX(${props => props.isOpen ? '0' : '-100%'});
  transition: transform 0.3s;
  z-index: 999;
  overflow-y: auto;
  backdrop-filter: blur(10px);
`

const ToggleButton = styled.button`
  position: fixed;
  left: ${props => props.isOpen ? '250px' : '0'};
  top: 70px;
  width: 40px;
  height: 40px;
  background: rgba(0, 0, 0, 0.8);
  border: none;
  border-radius: 0 8px 8px 0;
  color: #fff;
  cursor: pointer;
  z-index: 1001;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  transition: left 0.3s;

  &:hover {
    background: rgba(0, 0, 0, 1);
  }
`

const MenuList = styled.ul`
  list-style: none;
  padding: 20px 0;
  margin: 0;
`

const MenuItem = styled.li`
  padding: 12px 20px;
  color: #fff;
  cursor: pointer;
  transition: all 0.3s;
  border-left: 3px solid transparent;

  &:hover {
    background: rgba(255, 255, 255, 0.1);
    border-left-color: #ffd700;
  }
`

function Sidebar({ isOpen, onToggle }) {
  return (
    <>
      <ToggleButton isOpen={isOpen} onClick={onToggle}>
        {isOpen ? '◀' : '▶'}
      </ToggleButton>
      <SidebarContainer isOpen={isOpen}>
        <MenuList>
          <MenuItem>게임 설정</MenuItem>
          <MenuItem>성능 모니터링</MenuItem>
          <MenuItem>레벨 생성기</MenuItem>
          <MenuItem>캐릭터 설정</MenuItem>
          <MenuItem>적 설정</MenuItem>
          <MenuItem>데이터 시뮬레이션</MenuItem>
          <MenuItem>디버깅 툴</MenuItem>
        </MenuList>
      </SidebarContainer>
    </>
  )
}

export default Sidebar

