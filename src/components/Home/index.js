import {Component} from 'react'
import {RiCloseLine} from 'react-icons/ri'
import Popup from 'reactjs-popup'
import 'reactjs-popup/dist/index.css'

import {
  PlayGroundBgContainer,
  ButtonContainer,
  ButtonItem,
  ImageItem,
  RulesButton,
  RulesContainer,
  RulesImageContainer,
  RulesImage,
  CloseButton,
  ResultContainer,
  CardsContainer,
  ResultCard,
  CardText,
  StatusText,
  PlayAgainButton,
} from './StyledComponents'
import ScoreBoard from '../ScoreBoard'

class Home extends Component {
  state = {
    myOption: {},
    opponentOption: {},
    score: 0,
    status: '',
    showResults: false,
  }

  changeOptions = (id, imageUrl) => {
    const {choicesList} = this.props
    const randomNum = Math.floor(Math.random() * 3)
    const opositeOption = choicesList[randomNum].id
    const opositeImage = choicesList[randomNum].imageUrl
    if (
      (id === 'ROCK' && opositeOption === 'SCISSORS') ||
      (id === 'PAPER' && opositeOption === 'ROCK') ||
      (id === 'SCISSORS' && opositeOption === 'PAPER')
    ) {
      this.setState(prevState => ({
        score: prevState.score + 1,
        status: 'YOU WON',
        myOption: [id, imageUrl],
        opponentOption: [opositeOption, opositeImage],
        showResults: true,
      }))
    } else if (
      (id === 'ROCK' && opositeOption === 'PAPER') ||
      (id === 'PAPER' && opositeOption === 'SCISSORS') ||
      (id === 'SCISSORS' && opositeOption === 'ROCK')
    ) {
      this.setState(prevState => ({
        score: prevState.score - 1,
        status: 'YOU LOSE',
        myOption: [id, imageUrl],
        opponentOption: [opositeOption, opositeImage],
        showResults: true,
      }))
    } else {
      this.setState({
        myOption: [id, imageUrl],
        status: 'IT IS DRAW',
        opponentOption: [opositeOption, opositeImage],
        showResults: true,
      })
    }
  }

  playAgain = () => {
    this.setState({showResults: false})
  }

  renderResultContainer = () => {
    const {status, myOption, opponentOption} = this.state
    const clickPlayAgainButton = () => {
      this.playAgain()
    }
    return (
      <ResultContainer>
        <CardsContainer>
          <ResultCard>
            <CardText>YOU</CardText>
            <ImageItem src={myOption[1]} alt="your choice" />
          </ResultCard>
          <ResultCard>
            <CardText>OPPONENT</CardText>
            <ImageItem src={opponentOption[1]} alt="opponent choice" />
          </ResultCard>
        </CardsContainer>
        <StatusText>{status}</StatusText>
        <PlayAgainButton type="button" onClick={clickPlayAgainButton}>
          Play Again
        </PlayAgainButton>
      </ResultContainer>
    )
  }

  renderRockPaperScissiorList = each => {
    const onClickButton = () => {
      this.changeOptions(each.id, each.imageUrl)
    }
    let testId
    switch (each.id) {
      case 'ROCK':
        testId = 'rockButton'
        break
      case 'SCISSORS':
        testId = 'scissorsButton'
        break
      case 'PAPER':
        testId = 'paperButton'
        break
      default:
        break
    }
    return (
      <li key={each.id}>
        <ButtonItem data-testid={testId} type="button" onClick={onClickButton}>
          <ImageItem src={each.imageUrl} alt={each.id} />
        </ButtonItem>
      </li>
    )
  }

  renderRockPaperScissor = () => {
    const {choicesList} = this.props
    return (
      <ButtonContainer>
        {choicesList.map(each => this.renderRockPaperScissiorList(each))}
      </ButtonContainer>
    )
  }

  render() {
    const {myOption, score, opponentOption, showResults} = this.state
    console.log(myOption, opponentOption)
    return (
      <PlayGroundBgContainer>
        <ScoreBoard score={score} />
        {showResults
          ? this.renderResultContainer()
          : this.renderRockPaperScissor()}
        <Popup
          modal
          trigger={
            <RulesButton type="button" className="trigger-button">
              Rules
            </RulesButton>
          }
        >
          {close => (
            <RulesContainer>
              <CloseButton
                type="button"
                className="trigger-button"
                onClick={() => close()}
              >
                <RiCloseLine />
              </CloseButton>
              <RulesImageContainer>
                <RulesImage
                  src="https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/rules-image.png"
                  alt="rules"
                />
              </RulesImageContainer>
            </RulesContainer>
          )}
        </Popup>
      </PlayGroundBgContainer>
    )
  }
}

export default Home
