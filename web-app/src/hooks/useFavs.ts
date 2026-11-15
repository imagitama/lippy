import { useEffect, useState } from 'react'
import { CollectionNames, Fav, FavFields } from 'shared/modules/favs'

import useDatabaseQuery, { Operators } from './useDatabaseQuery'
import useUserId from './useUserId'
import useDataStoreDelete from './useDataStoreDelete'
import useDataStoreCreate from './useDataStoreCreate'
import { DataStoreErrorCode } from '@/data-store'
import useEventFavoriting from './useEventFavoriting'
import useStorage from './useStorage'

export const useCreateFav = (): [
  boolean,
  boolean,
  null | DataStoreErrorCode,
  (fields: FavFields) => Promise<void>,
  () => void
] => {
  const [isLoading, isSuccess, lastErrorCode, createFav, clear] =
    useDataStoreCreate<FavFields, Fav>(CollectionNames.Favs, {
      queryName: 'create-fav',
    })

  const createFavAndUpdateCache = async (fields: FavFields) => {
    const newFav = await createFav(fields)
    if (!newFav) throw new Error('No fav')
    onFavCreated(newFav)
  }

  return [isLoading, isSuccess, lastErrorCode, createFavAndUpdateCache, clear]
}

export const useDeleteFav = (): [
  boolean,
  boolean,
  null | DataStoreErrorCode,
  (id: string) => Promise<void>,
  () => void
] => {
  const [isLoading, isSuccess, lastErrorCode, deleteFav, clear] =
    useDataStoreDelete(CollectionNames.Favs, false, {
      queryName: 'delete-fav',
    })

  const deleteFavAndUpdateCache = async (favId: string) => {
    await deleteFav(favId)
    onFavDeleted(favId)
  }

  return [isLoading, isSuccess, lastErrorCode, deleteFavAndUpdateCache, clear]
}

let cachedFavs: null | Fav[] = null
let subs: (() => void)[] = []

export const onFavCreated = (fav: Fav) => {
  cachedFavs?.push(fav)
  for (var sub of subs) {
    sub()
  }
}
export const onFavDeleted = (favId: string) => {
  if (cachedFavs) {
    cachedFavs = cachedFavs.filter((fav) => fav.id !== favId)
  }
  // console.debug('useFavs - notify subs', favId, subs.length)
  for (var sub of subs) {
    sub()
  }
}

const KEY = 'favs'

type LocalFavs = {
  clubIds: string[]
  eventIds: string[]
  performerIds: string[]
  performerNames: string[]
}

const DEFAULT_FAVS: LocalFavs = {
  clubIds: [],
  eventIds: [],
  performerIds: [],
  performerNames: [],
}

const useLocalFavs = (
  clubId?: string,
  eventId?: string,
  performerId?: string,
  performerName?: string
) => {
  const [localFavs, storeLocalFavs] = useStorage<LocalFavs>(KEY, DEFAULT_FAVS)

  let isFaved

  if (clubId) {
    isFaved = localFavs.clubIds.includes(clubId)
  } else if (eventId) {
    isFaved = localFavs.eventIds.includes(eventId)
  } else if (performerId) {
    isFaved = localFavs.performerIds.includes(performerId)
  } else {
    isFaved = localFavs.performerNames.includes(performerName!)
  }

  const toggleFav = () => {
    // console.debug(`toggleFav`)

    let newVal = {}

    if (clubId) {
      newVal = {
        clubIds: isFaved
          ? localFavs.clubIds.filter((id) => id !== clubId)
          : localFavs.clubIds.concat([clubId]),
      }
    } else if (eventId) {
      newVal = {
        eventIds: isFaved
          ? localFavs.eventIds.filter((id) => id !== eventId)
          : localFavs.eventIds.concat([eventId]),
      }
    } else if (performerId) {
      newVal = {
        performerIds: isFaved
          ? localFavs.performerIds.filter((id) => id !== performerId)
          : localFavs.performerIds.concat([performerId]),
      }
    } else {
      newVal = {
        performerNames: isFaved
          ? localFavs.performerNames.filter((id) => id !== performerName)
          : localFavs.performerNames.concat([performerName!]),
      }
    }

    // console.debug(`toggleFav ${isFaved} => ${!isFaved}`, newVal)

    storeLocalFavs({ ...localFavs, ...newVal })
  }

  return [isFaved, toggleFav, localFavs] as const
}

const useFavs = (
  clubId?: string,
  eventId?: string,
  performerId?: string,
  performerName?: string
): [
  boolean,
  string | null,
  boolean,
  boolean,
  () => void,
  null | Fav,
  // timeline
  LocalFavs,
  Fav[] | null
] => {
  const myUserId = useUserId()
  const [isLocallyFaved, toggleLocalFav, localFavs] = useLocalFavs(
    clubId,
    eventId,
    performerId,
    performerName
  )
  const [storedFavs, setStoredFavs] = useState<null | Fav[]>(cachedFavs)
  const [isLoading, lastErrorCode, remoteFavs] = useDatabaseQuery<Fav>(
    CollectionNames.Favs,
    myUserId && !cachedFavs
      ? [['createdby', Operators.EQUALS, myUserId]]
      : false
  )

  useEffect(() => {
    const cb = () => {
      // console.debug(`useFavs - cache updated`, cachedFavs)
      setStoredFavs(cachedFavs)
    }

    subs.push(cb)

    return () => {
      subs = subs.filter((item) => item !== cb)
    }
  }, [])

  useEffect(() => {
    if (remoteFavs) {
      // console.debug(
      //   `useFavs - new favs loaded, hydrating cache...`,
      //   remoteFavs.map((fav) => fav.eventid)
      // )
      cachedFavs = remoteFavs
      setStoredFavs(cachedFavs)
    }
  }, [remoteFavs?.map((fav) => fav.id).join(',') || ''])

  const remoteFav =
    storedFavs?.find(
      (fav) =>
        (eventId !== undefined && fav.eventid === eventId) ||
        (clubId !== undefined && fav.clubid === clubId) ||
        (performerId !== undefined && fav.performerid === performerId) ||
        (performerName !== undefined && fav.performername === performerName)
    ) || null

  const isFaved: boolean = isLocallyFaved || remoteFav !== null || false

  // console.debug(`useFavs`, performerName, {
  //   isFaved,
  //   isLocallyFaved,
  //   remoteFav,
  //   localFavs,
  //   storedFavs,
  // })

  return [
    isLoading,
    lastErrorCode,
    isFaved,
    isLocallyFaved,
    toggleLocalFav,
    remoteFav,
    // timeline
    localFavs,
    storedFavs,
  ]
}

export default useFavs
