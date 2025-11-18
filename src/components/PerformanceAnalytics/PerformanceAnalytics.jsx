import { useSelector } from 'react-redux'
import styled from 'styled-components'
import './PerformanceAnalytics.css'

const AnalyticsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
`

const MetricCard = styled.div`
  background: #f5f5f5;
  padding: 15px;
  border-radius: 8px;
  border-left: 4px solid ${props => props.color || '#667eea'};
`

const MetricLabel = styled.div`
  font-size: 12px;
  color: #666;
  margin-bottom: 5px;
  text-transform: uppercase;
`

const MetricValue = styled.div`
  font-size: 24px;
  font-weight: bold;
  color: #333;
`

const ChartContainer = styled.div`
  height: 200px;
  background: #f9f9f9;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #999;
  margin-top: 10px;
`

function PerformanceAnalytics() {
  const { fps, frameTime, errors, warnings } = useSelector(
    (state) => state.performance
  )

  const getFPSStatus = () => {
    if (fps >= 55) return { color: '#0f0', text: '우수' }
    if (fps >= 30) return { color: '#ff0', text: '보통' }
    return { color: '#f00', text: '나쁨' }
  }

  const fpsStatus = getFPSStatus()

  return (
    <AnalyticsContainer>
      <MetricCard color={fpsStatus.color}>
        <MetricLabel>FPS 상태</MetricLabel>
        <MetricValue style={{ color: fpsStatus.color }}>
          {fps} FPS ({fpsStatus.text})
        </MetricValue>
      </MetricCard>

      <MetricCard color="#667eea">
        <MetricLabel>평균 프레임 시간</MetricLabel>
        <MetricValue>{frameTime.toFixed(2)}ms</MetricValue>
      </MetricCard>

      <MetricCard color="#f00">
        <MetricLabel>오류 수</MetricLabel>
        <MetricValue>{errors.length}</MetricValue>
      </MetricCard>

      <MetricCard color="#ff0">
        <MetricLabel>경고 수</MetricLabel>
        <MetricValue>{warnings.length}</MetricValue>
      </MetricCard>

      <ChartContainer>
        <p>성능 차트 (향후 구현 예정)</p>
      </ChartContainer>
    </AnalyticsContainer>
  )
}

export default PerformanceAnalytics

