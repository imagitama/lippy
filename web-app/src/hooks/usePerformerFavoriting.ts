import useFavs from './useFavs'

const usePerformerFavoriting = (
  performerId?: string,
  performerName?: string
) => {
  return useFavs(undefined, undefined, performerId, performerName)
}

export default usePerformerFavoriting
