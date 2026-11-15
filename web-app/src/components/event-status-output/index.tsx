import { EventStatus } from 'shared/modules/world'
import styled from '@emotion/styled'

const Base = styled.span`
  padding: 0.5rem;
  color: #fff;
  font-weight: bold;
  border-radius: 0.5rem;
  text-transform: uppercase;
  text-align: center;
`
const Ended = styled(Base)`
  background-color: rgb(50, 50, 50);
`
const Live = styled(Base)`
  background-color: rgb(255, 0, 0);
`
const StartingSoon = styled(Base)`
  background-color: rgb(191, 194, 0);
`

const EventStatusOutput = ({ status }: { status: EventStatus }) => {
  switch (status) {
    case EventStatus.Ended:
      return <Ended>Ended</Ended>
    case EventStatus.Live:
      return <Live>Live</Live>
    case EventStatus.StartingSoon:
      return <StartingSoon>Starting Soon</StartingSoon>
    default:
  }
}

export default EventStatusOutput
