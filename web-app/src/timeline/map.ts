import { EventCategory, EventFields } from 'shared/modules/events'
import { ExternalData, ExternalEvent, ExternalEventSlot } from './types'
import { PerformanceFields } from 'shared/modules/performances'
import { AccessStatus } from 'shared/modules/common'

export type EventFieldsResult = Pick<
  EventFields,
  // | "clubid"
  | 'vrchatinstanceid'
  | 'name'
  | 'description'
  | 'posterurl'
  | 'category'
  | 'attachmentids'
  | 'startsat'
  | 'endsat'
  | 'isbackground'
  | 'genres'
  | 'tags'
> & {
  clubname: string
  performances: PerformanceFields[]
}

const toIso = (unixSeconds: number): string | null =>
  unixSeconds ? new Date(unixSeconds * 1000).toISOString() : null

const getPerformerName = (
  performerId: number,
  fullData: ExternalData
): string | null =>
  fullData.eventData.performers.find((perf) => perf.id === performerId)?.name ??
  null

const getPerformancesFromSlots = (
  slots: ExternalEventSlot[],
  fullData: ExternalData
): Omit<PerformanceFields, 'eventid'>[] =>
  slots
    .filter((slot) => slot.flag === 'performers' && slot.performers.length > 0)
    .flatMap((slot) => {
      const startsat = toIso(slot.start)
      const endsat = toIso(slot.start + slot.duration)

      return [...slot.performers]
        .sort((a, b) => a.order - b.order)
        .map((p) => ({
          eventid: null, // to populate
          performerid: null,
          name: getPerformerName(p.performerId, fullData),
          startsat,
          endsat,
          genres: [],
          accessstatus: AccessStatus.Public,
        }))
    })

export const getCategoryForExternalCategory = (
  externalCategory: number
): EventCategory => {
  switch (externalCategory) {
    case 1:
      return EventCategory.Music
    default:
      return EventCategory.Other
  }
}

const EXTERNAL_TAG_MAP: Record<number, string> = {
  // Platform (group 2)
  7: 'quest_compatible',
  15: 'ios_compatible',

  // Content rating (groups 1 and 4)
  1: 'nsfw_allowed',
  5: '18plus', // "Age gated"

  // Flashing lights (group 5)
  8: 'no_flash',
  9: 'mild_flashing_lights',
  10: 'severe_flashing_lights',
  11: 'flashing_lights_toggle',

  // Avatar performance (group 6)
  12: 'no_avatar_restriction',
  13: 'poor_or_better',
  14: 'medium_or_better',

  // Misc
  4: 'open_decks',
}

export const getTagsFromExternalTags = (tags: number[]): string[] =>
  tags.flatMap((t) => (EXTERNAL_TAG_MAP[t] ? [EXTERNAL_TAG_MAP[t]] : []))

// The document contains no genre data. Its tags and categories (Music, Podcast,
// Roleplay, Fitness, Community, Theatre & Art) describe event types, not genres.
// Fill this in if the API exposes genres elsewhere (e.g. on the event or
// performer objects).
const EXTERNAL_GENRE_MAP: Record<number, string> = {
  // 2: "...",
}

export const getGenresFromExternalTags = (tags: number[]): string[] =>
  tags.flatMap((t) => (EXTERNAL_GENRE_MAP[t] ? [EXTERNAL_GENRE_MAP[t]] : []))

const getClubName = (
  organizerIds: number[],
  theirEvent: ExternalData
): string | null => {
  const matches = theirEvent.eventData.organizers.filter((org) =>
    organizerIds.includes(org.id)
  )
  if (matches.length) return matches[0].name
  return null
}

type Mapping = {
  [T in keyof ExternalEvent]-?: {
    [O in keyof EventFields]-?: {
      theirName: T
      ourName: O
      map: (val: ExternalEvent[T], fullData: ExternalData) => EventFields[O]
    }
  }[keyof Event]
}[keyof ExternalEvent]

const getEndsAt = (
  fieldVal: any,
  fullData: ExternalData,
  event: ExternalEvent
): string | null => {
  if (fieldVal) return fieldVal
  return toIso(event.start + event.duration)
}

const mappings: Mapping[] = [
  { theirName: 'name', ourName: 'name', map: (v) => v },
  { theirName: 'description', ourName: 'description', map: (v) => v ?? '' },
  {
    theirName: 'category',
    ourName: 'category',
    map: getCategoryForExternalCategory,
  },
  { theirName: 'start', ourName: 'startsat', map: toIso },
  { theirName: 'end', ourName: 'endsat', map: getEndsAt },
  { theirName: 'tags', ourName: 'genres', map: getGenresFromExternalTags },
  { theirName: 'tags', ourName: 'tags', map: getTagsFromExternalTags },
  {
    theirName: 'eventSlots',
    ourName: 'performances',
    map: (maybeSlots, fullData) =>
      getPerformancesFromSlots(maybeSlots || [], fullData),
  },
  {
    theirName: 'organizers',
    ourName: 'clubname',
    map: (organizerIds, fullData) => getClubName(organizerIds, fullData),
  },
]

export const getEventFieldsFromExternalEvent = (
  event: ExternalEvent,
  fullData: ExternalData
): EventFieldsResult => {
  const result: any = {}

  for (const { theirName, ourName, map } of mappings) {
    result[ourName] = (
      map as (val: unknown, fullData: unknown, ev: unknown) => unknown
    )(event[theirName], fullData, event)
  }

  return result as EventFieldsResult
}
