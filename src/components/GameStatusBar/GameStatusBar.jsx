import { useSelector } from 'react-redux'
import styled from 'styled-components'
import './GameStatusBar.css'

const StatusBar = styled.div`
  display: flex;
  justify-content: space-around;
  align-items: center;
  width: 800px;
  padding: 15px;
  background: rgba(0, 0, 0, 0.8);
  border-radius: 8px;
  color: #fff;
  font-weight: bold;
`

const StatusItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
`

const Label = styled.span`
  font-size: 12px;
  color: #aaa;
  text-transform: uppercase;
`

const Value = styled.span`
  font-size: 24px;
  color: #ffd700;
`

function GameStatusBar() {
  const { score, level, lives, gameTime } = useSelector((state) => state.game)

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <StatusBar>
      <StatusItem>
        <Label>점수</Label>
        <Value>{score.toLocaleString()}</Value>
      </StatusItem>
      <StatusItem>
        <Label>레벨</Label>
        <Value>{level}</Value>
      </StatusItem>
      <StatusItem>
        <Label>생명</Label>
        <Value>{'❤️'.repeat(lives)}</Value>
      </StatusItem>
      <StatusItem>
        <Label>시간</Label>
        <Value>{formatTime(gameTime)}</Value>
      </StatusItem>
    </StatusBar>
  )
}

export default GameStatusBar

