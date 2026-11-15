export interface FavFields extends Record<string, any> {
  clubid: string | null
  eventid: string | null
  performerid: string | null
  performername: string | null
}

export interface Fav extends FavFields {
  id: string
  createdat: string
  createdby: string
}

export enum CollectionNames {
  Favs = 'favs',
}
