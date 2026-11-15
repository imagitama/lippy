import useStorage from './useStorage'

const IDS_KEY = 'performer-favs-ids'
const NAMES_KEY = 'performer-favs-names'

export const usePerformersFavoriting = (): [string[], string[]] => {
  const [existingIds] = useStorage<string[]>(IDS_KEY, [])
  const [existingNames] = useStorage<string[]>(NAMES_KEY, [])
  return [existingIds, existingNames]
}

const usePerformerFavoriting = (
  performerId: string | null,
  name: string | null
): [boolean, () => void] => {
  if (!performerId && !name) throw new Error('Need ID or name')
  const [existingIds, storeIds] = useStorage<string[]>(IDS_KEY, [])
  const [existingNames, storeNames] = useStorage<string[]>(NAMES_KEY, [])
  const isFaved = performerId
    ? existingIds.includes(performerId)
    : existingNames.includes(name!)

  const toggleFav = () => {
    if (performerId) {
      if (isFaved) storeIds(existingIds.filter((id) => id !== performerId))
      else storeIds(existingIds.concat([performerId]))
    } else {
      if (isFaved) storeNames(existingNames.filter((id) => id !== name))
      else storeNames(existingNames.concat([name!]))
    }
  }

  console.debug(`usePerformerFavoriting`, performerId, name, isFaved)

  return [isFaved, toggleFav]
}

export default usePerformerFavoriting
