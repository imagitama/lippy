import FavoriteIcon from '@mui/icons-material/Favorite'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'

import useClubFavoriting from '@/hooks/useClubFavoriting'
import Button from '../button'
import { getPrefersBritishSpelling } from '@/utils'

const FavoriteClubButton = ({ clubId }: { clubId: string }) => {
  const [isFaved, toggleFav] = useClubFavoriting(clubId)
  return (
    <Button
      icon={isFaved ? <FavoriteIcon /> : <FavoriteBorderIcon />}
      onClick={toggleFav}
      color="secondary"
      title="Highlights the club in the timeline (all local)">
      {isFaved
        ? `Stop Favo${getPrefersBritishSpelling() ? 'u' : ''}riting`
        : `Favo${getPrefersBritishSpelling() ? 'u' : ''}rite This Club`}
    </Button>
  )
}

export default FavoriteClubButton
