import { useState } from 'react'
import styled from 'styled-components'
import './LevelEditor.css'

const EditorContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
`

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
`

const Label = styled.label`
  font-size: 14px;
  color: #333;
  font-weight: bold;
`

const Input = styled.input`
  padding: 10px;
  border: 2px solid #ddd;
  border-radius: 6px;
  font-size: 14px;

  &:focus {
    outline: none;
    border-color: #667eea;
  }
`

const Select = styled.select`
  padding: 10px;
  border: 2px solid #ddd;
  border-radius: 6px;
  font-size: 14px;
  background: #fff;

  &:focus {
    outline: none;
    border-color: #667eea;
  }
`

const Button = styled.button`
  padding: 12px 24px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #fff;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  font-weight: bold;
  cursor: pointer;
  transition: transform 0.2s;

  &:hover {
    transform: scale(1.05);
  }
`

function LevelEditor() {
  const [levelName, setLevelName] = useState('')
  const [enemyCount, setEnemyCount] = useState(10)
  const [difficulty, setDifficulty] = useState('normal')
  const [background, setBackground] = useState('space')

  const handleCreateLevel = () => {
    if (levelName) {
      alert(`레벨 "${levelName}" 생성 완료!\n적 수: ${enemyCount}\n난이도: ${difficulty}`)
      setLevelName('')
      setEnemyCount(10)
      setDifficulty('normal')
    }
  }

  return (
    <EditorContainer>
      <FormGroup>
        <Label>레벨 이름</Label>
        <Input
          type="text"
          value={levelName}
          onChange={(e) => setLevelName(e.target.value)}
          placeholder="레벨 이름을 입력하세요"
        />
      </FormGroup>

      <FormGroup>
        <Label>적의 수</Label>
        <Input
          type="number"
          min="1"
          max="100"
          value={enemyCount}
          onChange={(e) => setEnemyCount(parseInt(e.target.value))}
        />
      </FormGroup>

      <FormGroup>
        <Label>난이도</Label>
        <Select
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
        >
          <option value="easy">쉬움</option>
          <option value="normal">보통</option>
          <option value="hard">어려움</option>
        </Select>
      </FormGroup>

      <FormGroup>
        <Label>배경</Label>
        <Select
          value={background}
          onChange={(e) => setBackground(e.target.value)}
        >
          <option value="space">우주</option>
          <option value="clouds">구름</option>
          <option value="city">도시</option>
        </Select>
      </FormGroup>

      <Button onClick={handleCreateLevel}>레벨 생성</Button>
    </EditorContainer>
  )
}

export default LevelEditor

