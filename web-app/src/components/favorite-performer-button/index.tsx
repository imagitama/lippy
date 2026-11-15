import FavoriteIcon from '@mui/icons-material/Favorite'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'

import Button, { ButtonProps } from '../button'
// import { getPrefersBritishSpelling } from '@/utils'
import usePerformerFavoriting from '@/hooks/usePerformerFavoriting'

const FavoritePerformerButton = ({
  performerId,
  name,
  ...buttonProps
}: { performerId: string | null; name: string | null } & ButtonProps) => {
  const [isFaved, toggleFav] = usePerformerFavoriting(performerId, name)
  return (
    <Button
      icon={isFaved ? <FavoriteIcon /> : <FavoriteBorderIcon />}
      onClick={toggleFav}
      color="secondary"
      title="Highlights the performer in the timeline (all local)"
      {...buttonProps}>
      {/* {isFaved
        ? `Stop Favo${getPrefersBritishSpelling() ? 'u' : ''}riting`
        : `Favo${getPrefersBritishSpelling() ? 'u' : ''}rite This Event`} */}
    </Button>
  )
}

export default FavoritePerformerButton
