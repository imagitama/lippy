import ErrorMessage from '@/components/error-message'
import LoadingIndicator from '@/components/loading-indicator'
import useDataStoreItems from '@/hooks/useDataStoreItems'

import Table, {
  TableBody,
  TableCell,
  TableRow,
} from '@/components/responsive-table'

enum ViewNames {
  GetSecondaryWorldData = 'getsecondaryworlddata',
}

interface SecondaryWorldData {
  favs: FavsByVrcUserId
}

interface UserFavs {
  clubids: string[]
  eventids: string[]
  performerids: string[]
  performernames: string[]
}

type FavsByVrcUserId = Record<string, UserFavs>

const Favs = () => {
  const [isLoading, lastErrorCode, results] =
    useDataStoreItems<SecondaryWorldData>(ViewNames.GetSecondaryWorldData)

  if (isLoading) return <LoadingIndicator message="Loading favs..." />
  if (lastErrorCode !== null)
    return (
      <ErrorMessage errorCode={lastErrorCode}>Failed to load favs</ErrorMessage>
    )

  const favs = results![0].favs

  return (
    <Table size="small">
      <TableBody>
        {Object.entries(favs).map(([vrcUserId, favs]) => (
          <TableRow>
            <TableCell>{vrcUserId}</TableCell>
            <TableCell>
              <Table size="small">
                <TableBody>
                  {Object.entries(favs).map(([key, val]) => (
                    <TableRow>
                      <TableCell>{key}</TableCell>
                      <TableCell>{val}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

export default Favs
