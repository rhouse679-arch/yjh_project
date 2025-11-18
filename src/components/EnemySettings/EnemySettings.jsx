import { useState } from 'react'
import styled from 'styled-components'
import './EnemySettings.css'

const SettingsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
`

const EnemyTypeCard = styled.div`
  background: #f5f5f5;
  padding: 20px;
  border-radius: 8px;
  border: 2px solid #ddd;
`

const EnemyTypeTitle = styled.h3`
  color: #333;
  margin-bottom: 15px;
  font-size: 18px;
`

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
  margin-bottom: 15px;
`

const Label = styled.label`
  font-size: 12px;
  color: #666;
  font-weight: bold;
`

const Input = styled.input`
  padding: 8px;
  border: 2px solid #ddd;
  border-radius: 4px;
  font-size: 14px;

  &:focus {
    outline: none;
    border-color: #667eea;
  }
`

const Button = styled.button`
  padding: 10px 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #fff;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  font-weight: bold;
  cursor: pointer;
  transition: transform 0.2s;
  width: 100%;

  &:hover {
    transform: scale(1.05);
  }
`

function EnemySettings() {
  const [basicEnemy, setBasicEnemy] = useState({
    speed: 2,
    health: 50,
    score: 100,
  })

  const [fastEnemy, setFastEnemy] = useState({
    speed: 4,
    health: 30,
    score: 150,
  })

  const [bossEnemy, setBossEnemy] = useState({
    speed: 1,
    health: 500,
    score: 1000,
  })

  const handleSave = (type, data) => {
    alert(`${type} 설정 저장 완료!`)
  }

  return (
    <SettingsContainer>
      <EnemyTypeCard>
        <EnemyTypeTitle>기본 적</EnemyTypeTitle>
        <FormGroup>
          <Label>속도</Label>
          <Input
            type="number"
            value={basicEnemy.speed}
            onChange={(e) =>
              setBasicEnemy({ ...basicEnemy, speed: parseInt(e.target.value) })
            }
          />
        </FormGroup>
        <FormGroup>
          <Label>체력</Label>
          <Input
            type="number"
            value={basicEnemy.health}
            onChange={(e) =>
              setBasicEnemy({ ...basicEnemy, health: parseInt(e.target.value) })
            }
          />
        </FormGroup>
        <FormGroup>
          <Label>점수</Label>
          <Input
            type="number"
            value={basicEnemy.score}
            onChange={(e) =>
              setBasicEnemy({ ...basicEnemy, score: parseInt(e.target.value) })
            }
          />
        </FormGroup>
        <Button onClick={() => handleSave('기본 적', basicEnemy)}>
          저장
        </Button>
      </EnemyTypeCard>

      <EnemyTypeCard>
        <EnemyTypeTitle>빠른 적</EnemyTypeTitle>
        <FormGroup>
          <Label>속도</Label>
          <Input
            type="number"
            value={fastEnemy.speed}
            onChange={(e) =>
              setFastEnemy({ ...fastEnemy, speed: parseInt(e.target.value) })
            }
          />
        </FormGroup>
        <FormGroup>
          <Label>체력</Label>
          <Input
            type="number"
            value={fastEnemy.health}
            onChange={(e) =>
              setFastEnemy({ ...fastEnemy, health: parseInt(e.target.value) })
            }
          />
        </FormGroup>
        <FormGroup>
          <Label>점수</Label>
          <Input
            type="number"
            value={fastEnemy.score}
            onChange={(e) =>
              setFastEnemy({ ...fastEnemy, score: parseInt(e.target.value) })
            }
          />
        </FormGroup>
        <Button onClick={() => handleSave('빠른 적', fastEnemy)}>저장</Button>
      </EnemyTypeCard>

      <EnemyTypeCard>
        <EnemyTypeTitle>보스 적</EnemyTypeTitle>
        <FormGroup>
          <Label>속도</Label>
          <Input
            type="number"
            value={bossEnemy.speed}
            onChange={(e) =>
              setBossEnemy({ ...bossEnemy, speed: parseInt(e.target.value) })
            }
          />
        </FormGroup>
        <FormGroup>
          <Label>체력</Label>
          <Input
            type="number"
            value={bossEnemy.health}
            onChange={(e) =>
              setBossEnemy({ ...bossEnemy, health: parseInt(e.target.value) })
            }
          />
        </FormGroup>
        <FormGroup>
          <Label>점수</Label>
          <Input
            type="number"
            value={bossEnemy.score}
            onChange={(e) =>
              setBossEnemy({ ...bossEnemy, score: parseInt(e.target.value) })
            }
          />
        </FormGroup>
        <Button onClick={() => handleSave('보스 적', bossEnemy)}>저장</Button>
      </EnemyTypeCard>
    </SettingsContainer>
  )
}

export default EnemySettings

