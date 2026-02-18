import styled from 'styled-components'

export const ScoreboardContainer = styled.div`
  padding: 25px;
  width: 90%;
  border: solid 2px #fff;
  border-radius: 10px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`
export const ListContainer = styled.ul`
  list-style-type: none;
  padding: 0px;
  margin: 0px;
  padding-left: 0px;
`

export const ListText = styled.h1`
  color: #fff;
  font-family: 'Bree Serif';
  font-size: 26px;
`

export const ScoreCard = styled.div`
  background-color: #fff;
  border-radius: 10px;
  padding: 5px;
  width: 180px;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
`
export const ScoreText = styled.p`
  color: #223a5f;
  font-size: 20px;
  font-family: 'Bree Serif';
  margin: 0px;
`

export const Score = styled.p`
  color: #223a5f;
  font-size: 50px;
  font-family: 'Roboto';
  margin: 0px;
`
