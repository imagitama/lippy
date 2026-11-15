import useFavs from './useFavs'

export const useEventsFavoriting = () => {}

const useEventFavoriting = (eventId: string) => {
  return useFavs(undefined, eventId)
}

export default useEventFavoriting
