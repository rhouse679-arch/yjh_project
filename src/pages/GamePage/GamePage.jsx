import { useEffect, useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import styled from 'styled-components'
import GameCanvas from '../../components/GameCanvas/GameCanvas'
import GameStatusBar from '../../components/GameStatusBar/GameStatusBar'
import PerformanceMonitor from '../../components/PerformanceMonitor/PerformanceMonitor'
import { startGame, updateGameTime } from '../../store/slices/gameSlice'
import { updateFPS } from '../../store/slices/performanceSlice'
import './GamePage.css'

const GameContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  max-width: 1200px;
  margin: 0 auto;
`

const GameWrapper = styled.div`
  position: relative;
  background: #000;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);
`

const ControlsInfo = styled.div`
  background: rgba(0, 0, 0, 0.7);
  padding: 15px;
  border-radius: 8px;
  color: #fff;
  text-align: center;
  max-width: 600px;

  h3 {
    margin-bottom: 10px;
    color: #ffd700;
  }

  p {
    margin: 5px 0;
    font-size: 14px;
  }
`

function GamePage() {
  const dispatch = useDispatch()
  const { isPlaying, gameTime } = useSelector((state) => state.game)
  const { showFPS } = useSelector((state) => state.settings)
  const gameTimeRef = useRef(0)
  const fpsRef = useRef({ frames: 0, lastTime: Date.now() })

  useEffect(() => {
    let animationFrameId
    let lastTime = performance.now()

    const updateLoop = (currentTime) => {
      const delta = currentTime - lastTime
      lastTime = currentTime

      // FPS 계산
      if (showFPS) {
        fpsRef.current.frames++
        const elapsed = Date.now() - fpsRef.current.lastTime
        if (elapsed >= 1000) {
          const fps = Math.round((fpsRef.current.frames * 1000) / elapsed)
          dispatch(updateFPS(fps))
          fpsRef.current.frames = 0
          fpsRef.current.lastTime = Date.now()
        }
      }

      // 게임 시간 업데이트
      if (isPlaying) {
        gameTimeRef.current += delta
        dispatch(updateGameTime(Math.floor(gameTimeRef.current / 1000)))
      }

      animationFrameId = requestAnimationFrame(updateLoop)
    }

    animationFrameId = requestAnimationFrame(updateLoop)

    return () => {
      cancelAnimationFrame(animationFrameId)
    }
  }, [isPlaying, dispatch, showFPS])

  const handleStartGame = () => {
    gameTimeRef.current = 0
    dispatch(startGame())
  }

  return (
    <GameContainer>
      <GameStatusBar />
      <GameWrapper>
        <GameCanvas onStartGame={handleStartGame} />
      </GameWrapper>
      {showFPS && <PerformanceMonitor />}
      <ControlsInfo>
        <h3>조작 방법</h3>
        <p>방향키: 이동 | 스페이스바: 발사 | P: 일시정지</p>
      </ControlsInfo>
    </GameContainer>
  )
}

export default GamePage

