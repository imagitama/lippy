import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { CollectionNames, Fav } from 'shared/modules/favs'

import { AppState, updateRemoteFavs } from '@/slices/app'
import useUserId from './useUserId'
import { handleError } from '@/error-handling'
import { getDataStoreErrorCodeFromError, readRecordsByUser } from '@/data-store'
import useSupabaseClient from './useSupabaseClient'

const useFavsLoading = () => {
  const dispatch = useDispatch()
  const updateState = (newState: AppState['remoteFavs']) =>
    dispatch(updateRemoteFavs(newState))
  const client = useSupabaseClient()
  const myUserId = useUserId()

  // console.debug(`useFavsLoading`, { myUserId, isLoading, lastErrorCode, favs })

  useEffect(() => {
    // console.debug(`useFavsLoading.useEffect`, myUserId)
    if (!myUserId) return
    ;(async () => {
      try {
        updateState({
          isLoading: true,
          lastErrorCode: null,
          favs: null,
        })

        console.debug(`useFavsLoading.load`)

        const newFavs = await readRecordsByUser<Fav>(
          client,
          CollectionNames.Favs,
          myUserId
        )

        updateState({
          isLoading: false,
          lastErrorCode: null,
          favs: newFavs,
        })
      } catch (err) {
        console.error(err)
        handleError(err)

        updateState({
          isLoading: false,
          lastErrorCode: getDataStoreErrorCodeFromError(err as Error),
          favs: null,
        })
      }
    })()
  }, [myUserId !== null])
}

export default useFavsLoading
