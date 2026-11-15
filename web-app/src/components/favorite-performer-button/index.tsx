import { ButtonProps } from '../button'
import FavoriteButton from '../favorite-button'

const FavoritePerformerButton = ({
  performerId,
  performerName,
  ...buttonProps
}: {
  performerId?: string
  performerName?: string
} & ButtonProps) => {
  return (
    <FavoriteButton
      performerId={performerId}
      performerName={performerName}
      {...buttonProps}
    />
  )
}

export default FavoritePerformerButton
