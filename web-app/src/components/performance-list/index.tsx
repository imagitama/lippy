import styled from '@emotion/styled'
import { FullPerformance, Performance } from 'shared/modules/performances'
import { CustomTheme } from '@/themes'
import moment from 'moment'
import { useMemo } from 'react'
import FavoritePerformerButton from '../favorite-performer-button'

const Root = styled.div`
  & > * {
    margin-bottom: 0.25rem;
  }
  & > *:last-child {
    margin-bottom: 0;
  }
`
const Item = styled.div`
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: ${({ theme }: { theme?: CustomTheme }) =>
    theme!.shape.borderRadius}px;
  padding: 0.25rem;
`
const Date = styled.div``
const Label = styled.div``
const Name = styled.span`
  width: 100%;
  font-weight: bold;
  margin-right: 0.25rem;
`
const Genres = styled.span`
  font-size: 75%;
`

function getFriendlyDate(date: string): string {
  return moment(date).format('HH:mm')
}

const getPerformanceLabel = (perf: Performance | FullPerformance) =>
  'fullperformername' in perf && perf.fullperformername
    ? perf.fullperformername
    : perf.name || perf.performerid

export const PerformanceListItem = ({
  performances,
}: {
  performances: (Performance | FullPerformance)[]
}) => {
  const { startsat, endsat, id, name } = performances[0]

  return (
    <Item>
      <Date>{getFriendlyDate(startsat)}</Date>
      <Label>
        {performances.map((perf, idx) => (
          <Name>
            {getPerformanceLabel(perf)}{' '}
            <FavoritePerformerButton
              performerId={perf.performerid || undefined}
              performerName={perf.name || undefined}
              size="small"
              children={null}
            />
          </Name>
        ))}
        <Genres>
          {performances.flatMap((perf) => perf.genres).join(', ')}
        </Genres>
      </Label>
      <Date>{getFriendlyDate(endsat)}</Date>
    </Item>
  )
}

const PerformanceList = ({
  performances,
}: {
  performances: FullPerformance[]
}) => {
  const groups = useMemo(() => {
    const map = new Map<string, FullPerformance[]>()

    for (const perf of performances) {
      const key = `${perf.startsat}-${perf.endsat}`
      const existing = map.get(key)
      if (existing) existing.push(perf)
      else map.set(key, [perf])
    }

    return Array.from(map.entries())
  }, [performances])

  return (
    <Root>
      {groups.map(([key, group]) => (
        <PerformanceListItem key={key} performances={group} />
      ))}
    </Root>
  )
}

export default PerformanceList
