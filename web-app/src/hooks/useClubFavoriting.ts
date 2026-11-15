import useStorage from './useStorage'

const KEY = 'club-favs'

export const useClubsFavoriting = (): string[] => {
  const [existingIds] = useStorage<string[]>(KEY, [])
  return existingIds
}

const useClubFavoriting = (clubId: string): [boolean, () => void] => {
  const [existingIds, storeIds] = useStorage<string[]>(KEY, [])
  const isFaved = existingIds.includes(clubId)

  const toggleFav = () => {
    if (isFaved) storeIds(existingIds.filter((id) => id !== clubId))
    else storeIds(existingIds.concat([clubId]))
  }

  return [isFaved, toggleFav]
}

export default useClubFavoriting
