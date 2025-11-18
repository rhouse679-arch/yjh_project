import { useSelector } from 'react-redux'
import styled from 'styled-components'
import './PerformanceMonitor.css'

const MonitorContainer = styled.div`
  position: fixed;
  top: 70px;
  right: 20px;
  background: rgba(0, 0, 0, 0.8);
  padding: 15px;
  border-radius: 8px;
  color: #fff;
  font-family: monospace;
  font-size: 14px;
  min-width: 200px;
  z-index: 100;
`

const MonitorItem = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;

  &:last-child {
    margin-bottom: 0;
  }
`

const Label = styled.span`
  color: #aaa;
`

const Value = styled.span`
  color: ${props => {
    if (props.type === 'fps') {
      if (props.value >= 55) return '#0f0'
      if (props.value >= 30) return '#ff0'
      return '#f00'
    }
    return '#0ff'
  }};
  font-weight: bold;
`

function PerformanceMonitor() {
  const { fps, frameTime, memoryUsage } = useSelector(
    (state) => state.performance
  )
  const { showFPS } = useSelector((state) => state.settings)

  if (!showFPS) return null

  return (
    <MonitorContainer>
      <MonitorItem>
        <Label>FPS:</Label>
        <Value type="fps" value={fps}>{fps}</Value>
      </MonitorItem>
      <MonitorItem>
        <Label>Frame Time:</Label>
        <Value>{frameTime.toFixed(2)}ms</Value>
      </MonitorItem>
      {memoryUsage > 0 && (
        <MonitorItem>
          <Label>Memory:</Label>
          <Value>{(memoryUsage / 1024 / 1024).toFixed(2)}MB</Value>
        </MonitorItem>
      )}
    </MonitorContainer>
  )
}

export default PerformanceMonitor

