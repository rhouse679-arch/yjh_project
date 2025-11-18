import { useSelector, useDispatch } from 'react-redux'
import styled from 'styled-components'
import { clearErrors, clearWarnings } from '../../store/slices/performanceSlice'
import './DebugTool.css'

const DebugContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
`

const LogSection = styled.div`
  background: #1e1e1e;
  border-radius: 8px;
  padding: 15px;
  max-height: 300px;
  overflow-y: auto;
  font-family: monospace;
  font-size: 12px;
`

const LogEntry = styled.div`
  padding: 5px 0;
  border-bottom: 1px solid #333;
  color: ${props => {
    if (props.type === 'error') return '#f44'
    if (props.type === 'warning') return '#ff4'
    return '#4f4'
  }};
`

const LogTimestamp = styled.span`
  color: #888;
  margin-right: 10px;
`

const ButtonGroup = styled.div`
  display: flex;
  gap: 10px;
`

const Button = styled.button`
  padding: 8px 16px;
  background: ${props => props.variant === 'danger' ? '#f44' : '#667eea'};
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

const EmptyMessage = styled.div`
  color: #888;
  text-align: center;
  padding: 20px;
`

function DebugTool() {
  const dispatch = useDispatch()
  const { errors, warnings } = useSelector((state) => state.performance)

  return (
    <DebugContainer>
      <ButtonGroup>
        <Button onClick={() => dispatch(clearErrors())}>
          오류 로그 지우기
        </Button>
        <Button onClick={() => dispatch(clearWarnings())}>
          경고 로그 지우기
        </Button>
      </ButtonGroup>

      <div>
        <h3 style={{ color: '#333', marginBottom: '10px' }}>오류 로그</h3>
        <LogSection>
          {errors.length === 0 ? (
            <EmptyMessage>오류가 없습니다.</EmptyMessage>
          ) : (
            errors.map((error) => (
              <LogEntry key={error.id} type="error">
                <LogTimestamp>
                  {new Date(error.timestamp).toLocaleTimeString()}
                </LogTimestamp>
                {error.message}
              </LogEntry>
            ))
          )}
        </LogSection>
      </div>

      <div>
        <h3 style={{ color: '#333', marginBottom: '10px' }}>경고 로그</h3>
        <LogSection>
          {warnings.length === 0 ? (
            <EmptyMessage>경고가 없습니다.</EmptyMessage>
          ) : (
            warnings.map((warning) => (
              <LogEntry key={warning.id} type="warning">
                <LogTimestamp>
                  {new Date(warning.timestamp).toLocaleTimeString()}
                </LogTimestamp>
                {warning.message}
              </LogEntry>
            ))
          )}
        </LogSection>
      </div>
    </DebugContainer>
  )
}

export default DebugTool

