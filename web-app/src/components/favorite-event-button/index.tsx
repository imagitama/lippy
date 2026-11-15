import { ButtonProps } from '../button'
import FavoriteButton from '../favorite-button'

const FavoriteEventButton = ({
  eventId,
  ...buttonProps
}: { eventId: string } & ButtonProps) => {
  return <FavoriteButton eventId={eventId} {...buttonProps} />
}

export default FavoriteEventButton
