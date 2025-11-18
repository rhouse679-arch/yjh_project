import { useState } from 'react'
import styled from 'styled-components'
import './CharacterSettings.css'

const SettingsContainer = styled.div`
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

const RangeInput = styled.input`
  width: 100%;
`

const ValueDisplay = styled.span`
  color: #667eea;
  font-weight: bold;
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

function CharacterSettings() {
  const [speed, setSpeed] = useState(5)
  const [health, setHealth] = useState(100)
  const [fireRate, setFireRate] = useState(10)

  const handleSave = () => {
    alert(`캐릭터 설정 저장 완료!\n속도: ${speed}\n체력: ${health}\n발사 속도: ${fireRate}`)
  }

  return (
    <SettingsContainer>
      <FormGroup>
        <Label>
          이동 속도: <ValueDisplay>{speed}</ValueDisplay>
        </Label>
        <RangeInput
          type="range"
          min="1"
          max="10"
          value={speed}
          onChange={(e) => setSpeed(parseInt(e.target.value))}
        />
      </FormGroup>

      <FormGroup>
        <Label>
          체력: <ValueDisplay>{health}</ValueDisplay>
        </Label>
        <RangeInput
          type="range"
          min="50"
          max="200"
          value={health}
          onChange={(e) => setHealth(parseInt(e.target.value))}
        />
      </FormGroup>

      <FormGroup>
        <Label>
          발사 속도: <ValueDisplay>{fireRate}</ValueDisplay>
        </Label>
        <RangeInput
          type="range"
          min="1"
          max="20"
          value={fireRate}
          onChange={(e) => setFireRate(parseInt(e.target.value))}
        />
      </FormGroup>

      <Button onClick={handleSave}>설정 저장</Button>
    </SettingsContainer>
  )
}

export default CharacterSettings

