import type { PageSection } from '../shared/settings'

const HOME_SECTIONS: readonly PageSection[] = [
  'homeFeed',
  'homeStories',
  'homeSuggestions',
]
const FOLLOWING_SECTIONS: readonly PageSection[] = [
  'homeStories',
  'homeSuggestions',
]
const EXPLORE_SECTIONS: readonly PageSection[] = ['explore']
const REELS_SECTIONS: readonly PageSection[] = ['reels']
const NO_SECTIONS: readonly PageSection[] = []

// The Reels tab lives under `/reels/` and moves to `/reels/<id>/` as it
// scrolls. A reel shared by link is `/reel/<id>/`, singular, which is a plain
// post page and deliberately stays out of this.
const REELS_TAB_PATH = /^\/reels(\/[^/]+)?\/?$/

// The story viewer opens over the Home page, which stays mounted underneath,
// and closing it returns to `/`.
const STORY_VIEWER_PATH = /^\/stories\//

// Home's feeds of chosen accounts only. Switching to them from For you is a
// client-side navigation that changes the query string and nothing else.
const CHOSEN_ACCOUNT_VARIANTS = new Set(['following', 'favorites'])

// The sections the in-page card can speak for, one per page.
const CARD_SECTIONS: readonly PageSection[] = ['homeFeed', 'explore', 'reels']

export type RouteOptions = {
  search?: string
  followingFeed?: boolean
}

/**
 * Whether the address is Home's Following or Favorites feed, rather than For
 * you.
 */
export const isChosenAccountFeed = (pathname: string, search = '') => {
  return (
    pathname === '/' &&
    CHOSEN_ACCOUNT_VARIANTS.has(
      new URLSearchParams(search).get('variant') ?? '',
    )
  )
}

/**
 * The sections the extension may hide on a path. `null` marks a transparent
 * route: whatever was applied before it stays applied, because the page it
 * overlays is still in the DOM and clearing its sections would reveal them
 * behind the overlay. An empty list means nothing is hidden here.
 *
 * Only the pathname matters, with one exception: with `followingFeed` on, the
 * Following and Favorites feeds (`/?variant=following`, `/?variant=favorites`)
 * keep their posts and lose only the stories tray and suggestions.
 */
export const getRouteSections = (
  pathname: string,
  { search = '', followingFeed = false }: RouteOptions = {},
): readonly PageSection[] | null => {
  if (pathname === '/') {
    return followingFeed && isChosenAccountFeed(pathname, search)
      ? FOLLOWING_SECTIONS
      : HOME_SECTIONS
  }

  if (pathname === '/explore/' || pathname === '/explore') {
    return EXPLORE_SECTIONS
  }

  if (REELS_TAB_PATH.test(pathname)) {
    return REELS_SECTIONS
  }

  if (STORY_VIEWER_PATH.test(pathname)) {
    return null
  }

  return NO_SECTIONS
}

/**
 * The section the in-page card speaks for: the one whose removal empties the
 * page. Stories and suggestions stay a popup setting. `null` where there is no
 * card, including the story viewer and an allowed Following feed.
 */
export const getRoutePrimarySection = (
  pathname: string,
  options: RouteOptions = {},
): PageSection | null => {
  const sections = getRouteSections(pathname, options) ?? []
  return sections.find(section => CARD_SECTIONS.includes(section)) ?? null
}
