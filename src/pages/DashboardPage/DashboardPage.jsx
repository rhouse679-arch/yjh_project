import { useState } from 'react'
import styled from 'styled-components'
import PerformanceAnalytics from '../../components/PerformanceAnalytics/PerformanceAnalytics'
import LevelEditor from '../../components/LevelEditor/LevelEditor'
import CharacterSettings from '../../components/CharacterSettings/CharacterSettings'
import EnemySettings from '../../components/EnemySettings/EnemySettings'
import DebugTool from '../../components/DebugTool/DebugTool'
import './DashboardPage.css'

const DashboardContainer = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 20px;
`

const DashboardGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(500px, 1fr));
  gap: 20px;
  margin-bottom: 20px;
`

const Section = styled.section`
  background: rgba(255, 255, 255, 0.95);
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
`

const SectionTitle = styled.h2`
  color: #333;
  margin-bottom: 20px;
  font-size: 24px;
  border-bottom: 2px solid #667eea;
  padding-bottom: 10px;
`

function DashboardPage() {
  const [activeTab, setActiveTab] = useState('performance')

  return (
    <DashboardContainer>
      <h1 style={{ color: '#fff', marginBottom: '30px', fontSize: '36px' }}>
        게임 개발 관리 대시보드
      </h1>

      <DashboardGrid>
        <Section>
          <SectionTitle>성능 분석</SectionTitle>
          <PerformanceAnalytics />
        </Section>

        <Section>
          <SectionTitle>디버깅 툴</SectionTitle>
          <DebugTool />
        </Section>
      </DashboardGrid>

      <DashboardGrid>
        <Section>
          <SectionTitle>레벨 생성기</SectionTitle>
          <LevelEditor />
        </Section>

        <Section>
          <SectionTitle>캐릭터 설정</SectionTitle>
          <CharacterSettings />
        </Section>
      </DashboardGrid>

      <Section style={{ marginTop: '20px' }}>
        <SectionTitle>적 설정</SectionTitle>
        <EnemySettings />
      </Section>
    </DashboardContainer>
  )
}

export default DashboardPage

