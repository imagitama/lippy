import styled from '@emotion/styled'

import FavoriteIcon from '@mui/icons-material/Favorite'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'

import Button, { ButtonProps } from '../button'
import { getPrefersBritishSpelling } from '@/utils'
import useIsLoggedIn from '@/hooks/useIsLoggedIn'
import { handleError } from '@/error-handling'
import { Busy as BusyIcon } from '@/icons'
import ErrorMessage from '../error-message'
import useFavs, { useCreateFav, useDeleteFav } from '@/hooks/useFavs'

const Root = styled.div`
  padding: 0.5rem;
`

const FavoriteButton = ({
  clubId,
  eventId,
  performerId,
  performerName,
  asButton,
  ...buttonProps
}: {
  clubId?: string
  eventId?: string
  performerId?: string
  performerName?: string
  asButton?: boolean
} & ButtonProps) => {
  return null

  const isLoggedIn = useIsLoggedIn()
  const [isDeleting, isDeleteSuccess, lastErrorCodeDelete, deleteFav] =
    useDeleteFav()
  const [isCreating, isCreateSuccess, lastErrorCodeCreate, createFav] =
    useCreateFav()
  const [
    isLoading,
    lastErrorCode,
    isFaved,
    isLocallyFaved,
    toggleLocalFav,
    remoteFav,
  ] = useFavs(clubId, eventId, performerId, performerName)

  const isBusy = isLoading || isDeleting || isCreating

  // console.debug('FavoriteButton', { isFaved, isLocallyFaved, remoteFav })

  const onClick = async (e: React.SyntheticEvent) => {
    try {
      e.stopPropagation()
      e.preventDefault()

      if (isLoggedIn) {
        console.debug(`user is logged in`)

        if (isFaved) {
          console.debug(`it was faved so need to unfavorite`)

          if (remoteFav) {
            console.debug(`deleting remote fav...`)
            await deleteFav(remoteFav.id)
          } else {
            console.debug(`no remote fav to delete`)
          }
        } else {
          console.debug(`it wasnt faved so need to fav now`)
          console.debug(`creating remote fav...`)

          await createFav({
            clubid: clubId || null,
            eventid: eventId || null,
            performerid: performerId || null,
            performername: performerName || null,
          })
        }
      }

      console.debug(
        `toggling local fav ${isLocallyFaved} => ${!isLocallyFaved}`
      )

      toggleLocalFav()
    } catch (err) {
      console.error(err)
      handleError(err)
    }
  }

  if (lastErrorCodeCreate !== null)
    return (
      <ErrorMessage errorCode={lastErrorCodeCreate}>
        Failed to create
      </ErrorMessage>
    )
  if (lastErrorCodeDelete !== null)
    return (
      <ErrorMessage errorCode={lastErrorCodeDelete}>
        Failed to delete
      </ErrorMessage>
    )

  const title = isLoggedIn
    ? 'Stored locally AND synced with VRChat world'
    : 'Stored locally in your browser'

  if (asButton === false) {
    return (
      <Root onClick={onClick} title={title}>
        {isBusy ? (
          <BusyIcon />
        ) : isFaved ? (
          <FavoriteIcon />
        ) : (
          <FavoriteBorderIcon />
        )}
      </Root>
    )
  }

  return (
    <Button
      icon={
        isBusy ? (
          <BusyIcon />
        ) : isFaved ? (
          <FavoriteIcon />
        ) : (
          <FavoriteBorderIcon />
        )
      }
      onClick={onClick}
      color="secondary"
      title={title}
      {...buttonProps}>
      {buttonProps.children !== undefined
        ? buttonProps.children
        : isFaved
        ? `Stop Favo${getPrefersBritishSpelling() ? 'u' : ''}riting`
        : `Favo${getPrefersBritishSpelling() ? 'u' : ''}rite This ${
            clubId ? 'Club' : eventId ? 'Event' : 'Performer'
          }`}
    </Button>
  )
}

export default FavoriteButton
