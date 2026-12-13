import { describe, expect, it } from 'vitest'
import {
  getRoutePrimarySection,
  getRouteSections,
  isChosenAccountFeed,
} from './routes'

describe('getRoutePrimarySection', () => {
  it('names the section whose removal empties the page', () => {
    expect(getRoutePrimarySection('/')).toBe('homeFeed')
    expect(getRoutePrimarySection('/explore/')).toBe('explore')
    expect(getRoutePrimarySection('/reels/abc/')).toBe('reels')
  })

  it('has no card to offer elsewhere', () => {
    expect(getRoutePrimarySection('/direct/inbox/')).toBeNull()
    expect(getRoutePrimarySection('/stories/some.user/')).toBeNull()
    expect(getRoutePrimarySection('/p/abc/')).toBeNull()
  })
})

describe('getRouteSections', () => {
  it('gives Home its three sections', () => {
    expect(getRouteSections('/')).toEqual([
      'homeFeed',
      'homeStories',
      'homeSuggestions',
    ])
  })

  it('treats Explore as its grid only, with or without the slash', () => {
    expect(getRouteSections('/explore/')).toEqual(['explore'])
    expect(getRouteSections('/explore')).toEqual(['explore'])
  })

  it('covers the Reels tab and every reel it scrolls through', () => {
    expect(getRouteSections('/reels/')).toEqual(['reels'])
    expect(getRouteSections('/reels/Dc0eSCwM5mr/')).toEqual(['reels'])
    expect(getRouteSections('/reels/Dc0eSCwM5mr')).toEqual(['reels'])
  })

  // Shared links and anything reached on purpose stay untouched.
  it('leaves intentional destinations alone', () => {
    for (const pathname of [
      '/reel/Dc0eSCwM5mr/',
      '/p/DdLvHP8xU91/',
      '/direct/inbox/',
      '/direct/t/123/',
      '/some.user/',
      '/some.user/reels/',
      '/explore/people/',
      '/explore/search/keyword/',
      '/explore/tags/guitar/',
      '/accounts/edit/',
      '/notifications/',
    ]) {
      expect(getRouteSections(pathname), pathname).toEqual([])
    }
  })

  it('marks the story viewer as transparent', () => {
    expect(getRouteSections('/stories/some.user/')).toBeNull()
    expect(getRouteSections('/stories/some.user/3456/')).toBeNull()
  })
})

describe('the Following feed', () => {
  const ALLOWED = { followingFeed: true }

  it('recognises the Following and Favorites feeds on Home only', () => {
    expect(isChosenAccountFeed('/', '?variant=following')).toBe(true)
    expect(isChosenAccountFeed('/', '?variant=favorites')).toBe(true)
    expect(isChosenAccountFeed('/', '?variant=home')).toBe(false)
    expect(isChosenAccountFeed('/', '')).toBe(false)
    expect(isChosenAccountFeed('/explore/', '?variant=following')).toBe(false)
  })

  it('counts as Home while the option is off', () => {
    expect(getRouteSections('/', { search: '?variant=following' })).toEqual([
      'homeFeed',
      'homeStories',
      'homeSuggestions',
    ])
    expect(getRoutePrimarySection('/', { search: '?variant=following' })).toBe(
      'homeFeed',
    )
  })

  it('keeps its posts and loses only stories and suggestions when allowed', () => {
    for (const search of ['?variant=following', '?variant=favorites']) {
      expect(getRouteSections('/', { ...ALLOWED, search }), search).toEqual([
        'homeStories',
        'homeSuggestions',
      ])
      expect(getRoutePrimarySection('/', { ...ALLOWED, search })).toBeNull()
    }
  })

  it('leaves For you blocked when allowed', () => {
    expect(getRoutePrimarySection('/', ALLOWED)).toBe('homeFeed')
    expect(
      getRoutePrimarySection('/', { ...ALLOWED, search: '?variant=home' }),
    ).toBe('homeFeed')
  })
})
