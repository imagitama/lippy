import FavoriteIcon from '@mui/icons-material/Favorite'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'

import useEventFavoriting from '@/hooks/useEventFavoriting'
import Button from '../button'
import { getPrefersBritishSpelling } from '@/utils'

const FavoriteEventButton = ({ eventId }: { eventId: string }) => {
  const [isFaved, toggleFav] = useEventFavoriting(eventId)
  return (
    <Button
      icon={isFaved ? <FavoriteIcon /> : <FavoriteBorderIcon />}
      onClick={toggleFav}
      color="secondary"
      title="Highlights the event in the timeline (all local)">
      {isFaved
        ? `Stop Favo${getPrefersBritishSpelling() ? 'u' : ''}riting`
        : `Favo${getPrefersBritishSpelling() ? 'u' : ''}rite This Event`}
    </Button>
  )
}

export default FavoriteEventButton
