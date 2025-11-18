import { useEffect, useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import * as PIXI from 'pixi.js'
import styled from 'styled-components'
import {
  startGame,
  pauseGame,
  updateScore,
  loseLife,
  endGame,
} from '../../store/slices/gameSlice'
import { addError } from '../../store/slices/performanceSlice'
import { addScore } from '../../store/slices/leaderboardSlice'
import './GameCanvas.css'

const CanvasContainer = styled.div`
  position: relative;
  width: 800px;
  height: 600px;
  background: #000;
`

const StartScreen = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.9);
  z-index: 10;
  color: #fff;
`

const StartButton = styled.button`
  padding: 15px 40px;
  font-size: 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #fff;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: bold;
  transition: transform 0.2s;

  &:hover {
    transform: scale(1.05);
  }
`

function GameCanvas({ onStartGame }) {
  const canvasRef = useRef(null)
  const appRef = useRef(null)
  const playerRef = useRef(null)
  const bulletsRef = useRef([])
  const enemiesRef = useRef([])
  const keysRef = useRef({})
  const gameLoopRef = useRef(null)

  const dispatch = useDispatch()
  const { isPlaying, isPaused, gameOver, score, lives, level, gameTime } = useSelector(
    (state) => state.game
  )
  const scoreAddedRef = useRef(false)

  useEffect(() => {
    // PIXI 애플리케이션 초기화
    const app = new PIXI.Application({
      width: 800,
      height: 600,
      backgroundColor: 0x000033,
      antialias: true,
    })

    canvasRef.current.appendChild(app.view)
    appRef.current = app

    // 플레이어 생성
    const player = new PIXI.Graphics()
    player.beginFill(0x00ff00)
    player.drawRect(-15, -20, 30, 40)
    player.endFill()
    player.x = 400
    player.y = 500
    app.stage.addChild(player)
    playerRef.current = player

    // 키보드 이벤트
    const handleKeyDown = (e) => {
      keysRef.current[e.code] = true
      if (e.code === 'Space') {
        e.preventDefault()
        if (isPlaying && !isPaused) {
          shootBullet()
        }
      }
      if (e.code === 'KeyP') {
        if (isPlaying) {
          dispatch(pauseGame())
        }
      }
    }

    const handleKeyUp = (e) => {
      keysRef.current[e.code] = false
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)

    // 게임 루프
    const gameLoop = () => {
      if (!isPlaying || isPaused || gameOver) {
        gameLoopRef.current = requestAnimationFrame(gameLoop)
        return
      }

      // 플레이어 이동
      const speed = 5
      if (keysRef.current['ArrowLeft'] && player.x > 15) {
        player.x -= speed
      }
      if (keysRef.current['ArrowRight'] && player.x < 785) {
        player.x += speed
      }
      if (keysRef.current['ArrowUp'] && player.y > 20) {
        player.y -= speed
      }
      if (keysRef.current['ArrowDown'] && player.y < 580) {
        player.y += speed
      }

      // 총알 업데이트
      bulletsRef.current.forEach((bullet, index) => {
        bullet.y -= 10
        if (bullet.y < 0) {
          app.stage.removeChild(bullet)
          bulletsRef.current.splice(index, 1)
        }
      })

      // 적 생성 (랜덤)
      if (Math.random() < 0.02) {
        createEnemy()
      }

      // 적 업데이트
      enemiesRef.current.forEach((enemy, index) => {
        enemy.y += 2
        if (enemy.y > 600) {
          app.stage.removeChild(enemy)
          enemiesRef.current.splice(index, 1)
        }

        // 총알과 적 충돌 검사
        bulletsRef.current.forEach((bullet, bulletIndex) => {
          if (
            bullet.x < enemy.x + 20 &&
            bullet.x > enemy.x - 20 &&
            bullet.y < enemy.y + 20 &&
            bullet.y > enemy.y - 20
          ) {
            app.stage.removeChild(bullet)
            app.stage.removeChild(enemy)
            bulletsRef.current.splice(bulletIndex, 1)
            enemiesRef.current.splice(index, 1)
            dispatch(updateScore(100))
          }
        })

        // 플레이어와 적 충돌 검사
        if (
          player.x < enemy.x + 20 &&
          player.x > enemy.x - 20 &&
          player.y < enemy.y + 20 &&
          player.y > enemy.y - 20
        ) {
          app.stage.removeChild(enemy)
          enemiesRef.current.splice(index, 1)
          dispatch(loseLife())
        }
      })

      gameLoopRef.current = requestAnimationFrame(gameLoop)
    }

    gameLoopRef.current = requestAnimationFrame(gameLoop)

    const shootBullet = () => {
      const bullet = new PIXI.Graphics()
      bullet.beginFill(0xffff00)
      bullet.drawRect(-3, -10, 6, 20)
      bullet.endFill()
      bullet.x = player.x
      bullet.y = player.y - 20
      app.stage.addChild(bullet)
      bulletsRef.current.push(bullet)
    }

    const createEnemy = () => {
      const enemy = new PIXI.Graphics()
      enemy.beginFill(0xff0000)
      enemy.drawRect(-20, -20, 40, 40)
      enemy.endFill()
      enemy.x = Math.random() * 760 + 20
      enemy.y = -20
      app.stage.addChild(enemy)
      enemiesRef.current.push(enemy)
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current)
      }
      app.destroy(true)
    }
  }, [isPlaying, isPaused, gameOver, dispatch])

  // 생명이 0이 되면 게임 종료
  useEffect(() => {
    if (lives <= 0 && isPlaying && !gameOver) {
      dispatch(endGame())
    }
  }, [lives, isPlaying, gameOver, dispatch])

  // 게임 종료 시 점수 추가
  useEffect(() => {
    if (gameOver && !scoreAddedRef.current && score > 0) {
      const playerName = prompt('플레이어 이름을 입력하세요 (선택사항):') || '익명'
      dispatch(
        addScore({
          score,
          level,
          time: gameTime,
          playerName,
        })
      )
      scoreAddedRef.current = true
    }
    if (isPlaying) {
      scoreAddedRef.current = false
    }
  }, [gameOver, score, level, gameTime, dispatch, isPlaying])

  // 게임 리셋
  useEffect(() => {
    if (!isPlaying && appRef.current) {
      // 모든 적과 총알 제거
      enemiesRef.current.forEach((enemy) => {
        appRef.current.stage.removeChild(enemy)
      })
      bulletsRef.current.forEach((bullet) => {
        appRef.current.stage.removeChild(bullet)
      })
      enemiesRef.current = []
      bulletsRef.current = []
    }
  }, [isPlaying])

  const handleStart = () => {
    onStartGame()
  }

  return (
    <CanvasContainer>
      <div ref={canvasRef} />
      {!isPlaying && (
        <StartScreen>
          <h2 style={{ marginBottom: '20px', fontSize: '32px' }}>
            Strikers 1945
          </h2>
          {gameOver && (
            <p style={{ marginBottom: '20px', fontSize: '18px' }}>
              최종 점수: {score}
            </p>
          )}
          <StartButton onClick={handleStart}>
            {gameOver ? '다시 시작' : '게임 시작'}
          </StartButton>
        </StartScreen>
      )}
      {isPaused && (
        <StartScreen>
          <h2>일시정지</h2>
          <p>P 키를 눌러 계속하기</p>
        </StartScreen>
      )}
    </CanvasContainer>
  )
}

export default GameCanvas

