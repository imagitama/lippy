import { ButtonProps } from '../button'
import FavoriteButton from '../favorite-button'

const FavoriteClubButton = ({
  clubId,
  ...buttonProps
}: { clubId: string } & ButtonProps) => {
  return <FavoriteButton clubId={clubId} {...buttonProps} />
}

export default FavoriteClubButton
