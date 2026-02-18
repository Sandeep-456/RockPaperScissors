import {Component} from 'react'

import {
  ScoreboardContainer,
  ListText,
  ScoreCard,
  ScoreText,
  Score,
} from './StyledComponent'

class ScoreBoard extends Component {
  render() {
    const {score} = this.props
    return (
      <ScoreboardContainer>
        <ListText>
          Rock
          <br /> Paper
          <br /> Scissors
        </ListText>
        <ScoreCard>
          <ScoreText>Score</ScoreText>
          <Score>{score}</Score>
        </ScoreCard>
      </ScoreboardContainer>
    )
  }
}

export default ScoreBoard
