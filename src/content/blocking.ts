import {
  NAV_SECTIONS,
  PAGE_SECTIONS,
  type ExtensionSettings,
  type PageSection,
} from '../shared/settings'
import { BLOCKED_SECTION_ATTRS, HIDDEN_NAV_LINK_ATTRS } from './selectors'

// Hiding is declarative: the stylesheet does the work, so blocking a section is
// one attribute write and anything Instagram mounts afterwards is hidden as it
// mounts. `toggleAttribute` with a force leaves an attribute that already has
// the requested state untouched, so re-applying is free and queues no
// mutation.
export const setSectionBlocked = (section: PageSection, blocked: boolean) => {
  document.documentElement.toggleAttribute(
    BLOCKED_SECTION_ATTRS[section],
    blocked,
  )
}

export const isSectionBlocked = (section: PageSection) => {
  return document.documentElement.hasAttribute(BLOCKED_SECTION_ATTRS[section])
}

/**
 * Blocks exactly the sections that are both enabled and allowed on the route,
 * and clears every other one, so leaving a route restores what it hid.
 */
export const applySectionBlocking = (
  settings: ExtensionSettings,
  routeSections: readonly PageSection[],
) => {
  PAGE_SECTIONS.forEach(section => {
    setSectionBlocked(
      section,
      routeSections.includes(section) && settings[section],
    )
  })
}

/**
 * Hides the navigation link of each blocked section when `navLinks` is on, on
 * every route. The setting reads "don't tempt me", so it follows the section
 * switches rather than where the page is.
 */
export const applyNavLinkHiding = (settings: ExtensionSettings) => {
  NAV_SECTIONS.forEach(section => {
    document.documentElement.toggleAttribute(
      HIDDEN_NAV_LINK_ATTRS[section],
      settings.navLinks && settings[section],
    )
  })
}

export const isNavLinkHidden = (section: (typeof NAV_SECTIONS)[number]) => {
  return document.documentElement.hasAttribute(HIDDEN_NAV_LINK_ATTRS[section])
}

export const clearAllBlocking = () => {
  PAGE_SECTIONS.forEach(section => {
    setSectionBlocked(section, false)
  })
  NAV_SECTIONS.forEach(section => {
    document.documentElement.removeAttribute(HIDDEN_NAV_LINK_ATTRS[section])
  })
}
