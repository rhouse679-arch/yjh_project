import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import styled from 'styled-components'
import { addScore, addFeedback } from '../../store/slices/leaderboardSlice'
import './LeaderboardPage.css'

const LeaderboardContainer = styled.div`
  max-width: 1000px;
  margin: 0 auto;
  padding: 20px;
`

const LeaderboardTable = styled.table`
  width: 100%;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  margin-bottom: 30px;
`

const TableHeader = styled.thead`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #fff;
`

const TableRow = styled.tr`
  &:nth-child(even) {
    background: #f5f5f5;
  }

  &:hover {
    background: #e8e8e8;
  }
`

const TableCell = styled.td`
  padding: 15px;
  text-align: center;
`

const HeaderCell = styled.th`
  padding: 15px;
  text-align: center;
  font-weight: bold;
`

const FeedbackSection = styled.section`
  background: rgba(255, 255, 255, 0.95);
  border-radius: 12px;
  padding: 30px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
`

const FeedbackForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 15px;
`

const Input = styled.input`
  padding: 12px;
  border: 2px solid #ddd;
  border-radius: 8px;
  font-size: 16px;

  &:focus {
    outline: none;
    border-color: #667eea;
  }
`

const TextArea = styled.textarea`
  padding: 12px;
  border: 2px solid #ddd;
  border-radius: 8px;
  font-size: 16px;
  min-height: 100px;
  resize: vertical;

  &:focus {
    outline: none;
    border-color: #667eea;
  }
`

const Button = styled.button`
  padding: 12px 30px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #fff;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  transition: transform 0.2s;

  &:hover {
    transform: scale(1.05);
  }
`

const RatingContainer = styled.div`
  display: flex;
  gap: 10px;
  align-items: center;
`

const StarButton = styled.button`
  background: none;
  border: none;
  font-size: 30px;
  cursor: pointer;
  color: ${props => props.active ? '#ffd700' : '#ddd'};
  transition: transform 0.2s;

  &:hover {
    transform: scale(1.2);
  }
`

function LeaderboardPage() {
  const dispatch = useDispatch()
  const { scores } = useSelector((state) => state.leaderboard)
  const [playerName, setPlayerName] = useState('')
  const [rating, setRating] = useState(0)
  const [comment, setComment] = useState('')

  const handleSubmitFeedback = (e) => {
    e.preventDefault()
    if (rating > 0) {
      dispatch(addFeedback({ rating, comment }))
      setRating(0)
      setComment('')
      alert('피드백이 제출되었습니다!')
    }
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('ko-KR', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  return (
    <LeaderboardContainer>
      <h1 style={{ color: '#fff', marginBottom: '30px', fontSize: '36px' }}>
        리더보드
      </h1>

      <LeaderboardTable>
        <TableHeader>
          <tr>
            <HeaderCell>순위</HeaderCell>
            <HeaderCell>플레이어</HeaderCell>
            <HeaderCell>점수</HeaderCell>
            <HeaderCell>레벨</HeaderCell>
            <HeaderCell>시간</HeaderCell>
            <HeaderCell>날짜</HeaderCell>
          </tr>
        </TableHeader>
        <tbody>
          {scores.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} style={{ padding: '40px', color: '#999' }}>
                아직 기록이 없습니다. 게임을 플레이해보세요!
              </TableCell>
            </TableRow>
          ) : (
            scores.map((score, index) => (
              <TableRow key={score.id}>
                <TableCell>
                  <strong>#{index + 1}</strong>
                </TableCell>
                <TableCell>{score.playerName}</TableCell>
                <TableCell style={{ color: '#667eea', fontWeight: 'bold' }}>
                  {score.score.toLocaleString()}
                </TableCell>
                <TableCell>{score.level}</TableCell>
                <TableCell>{score.time}초</TableCell>
                <TableCell>{formatDate(score.date)}</TableCell>
              </TableRow>
            ))
          )}
        </tbody>
      </LeaderboardTable>

      <FeedbackSection>
        <h2 style={{ marginBottom: '20px', color: '#333' }}>피드백 남기기</h2>
        <FeedbackForm onSubmit={handleSubmitFeedback}>
          <RatingContainer>
            <span style={{ marginRight: '10px', color: '#333' }}>평점:</span>
            {[1, 2, 3, 4, 5].map((star) => (
              <StarButton
                key={star}
                type="button"
                active={star <= rating}
                onClick={() => setRating(star)}
              >
                ★
              </StarButton>
            ))}
          </RatingContainer>
          <TextArea
            placeholder="게임에 대한 의견을 남겨주세요..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />
          <Button type="submit">피드백 제출</Button>
        </FeedbackForm>
      </FeedbackSection>
    </LeaderboardContainer>
  )
}

export default LeaderboardPage

