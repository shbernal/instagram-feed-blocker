import { describe, expect, it } from 'vitest'
import {
  DEFAULT_SETTINGS,
  NAV_SECTIONS,
  PAGE_SECTIONS,
  type PageSection,
} from '../shared/settings'
import {
  applyNavLinkHiding,
  applySectionBlocking,
  clearAllBlocking,
  isNavLinkHidden,
  isSectionBlocked,
  setSectionBlocked,
} from './blocking'
import { getRouteSections } from './routes'

const blockedSections = () => {
  return PAGE_SECTIONS.filter(isSectionBlocked)
}

const HOME = getRouteSections('/') as readonly PageSection[]

describe('applySectionBlocking', () => {
  it('blocks every enabled section the route allows', () => {
    applySectionBlocking(DEFAULT_SETTINGS, HOME)

    expect(blockedSections()).toEqual([
      'homeFeed',
      'homeStories',
      'homeSuggestions',
    ])
  })

  it('leaves a section the user unblocked visible', () => {
    applySectionBlocking({ ...DEFAULT_SETTINGS, homeStories: false }, HOME)

    expect(blockedSections()).toEqual(['homeFeed', 'homeSuggestions'])
  })

  it('clears what the previous route blocked', () => {
    applySectionBlocking(DEFAULT_SETTINGS, HOME)
    applySectionBlocking(DEFAULT_SETTINGS, ['reels'])

    expect(blockedSections()).toEqual(['reels'])

    applySectionBlocking(DEFAULT_SETTINGS, [])

    expect(blockedSections()).toEqual([])
  })

  // Re-applying runs on every route check, so it must not churn the DOM.
  it('queues no mutation when nothing changed', () => {
    applySectionBlocking(DEFAULT_SETTINGS, HOME)

    const observer = new MutationObserver(() => undefined)
    observer.observe(document.documentElement, { attributes: true })
    applySectionBlocking(DEFAULT_SETTINGS, HOME)
    const records = observer.takeRecords()
    observer.disconnect()

    expect(records).toEqual([])
  })
})

describe('applyNavLinkHiding', () => {
  const hiddenLinks = () => {
    return NAV_SECTIONS.filter(isNavLinkHidden)
  }

  it('hides nothing while the setting is off', () => {
    applyNavLinkHiding(DEFAULT_SETTINGS)

    expect(hiddenLinks()).toEqual([])
  })

  it('hides the link of each blocked section once it is on', () => {
    applyNavLinkHiding({ ...DEFAULT_SETTINGS, navLinks: true })

    expect(hiddenLinks()).toEqual(['explore', 'reels'])

    applyNavLinkHiding({ ...DEFAULT_SETTINGS, navLinks: true, reels: false })

    expect(hiddenLinks()).toEqual(['explore'])
  })
})

describe('section attributes', () => {
  it('are all removed by clearAllBlocking', () => {
    PAGE_SECTIONS.forEach(section => setSectionBlocked(section, true))
    applyNavLinkHiding({ ...DEFAULT_SETTINGS, navLinks: true })

    clearAllBlocking()

    expect(blockedSections()).toEqual([])
    expect(NAV_SECTIONS.filter(isNavLinkHidden)).toEqual([])
  })
})
