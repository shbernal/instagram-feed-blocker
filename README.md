<div align="center">

<img src="public/icons/icon128.png" width="96" alt="">

# Instagram Feed Blocker

Hide Instagram's feed, stories, suggestions, Explore grid and Reels on desktop.
Messages, search, profiles and the posts people send you keep working.

</div>

## Before and after

<img src=".github/readme/before-after.png" alt="Side by side: Instagram Home with its feed, stories and suggestions, blurred, and the same page with all of it gone and a card with a Block Home feed switch in the middle">

The feed on the left is blurred on purpose. It is other people's content.

## What gets blocked

| Page    | Hidden                                                                          | Paused        |
| ------- | ------------------------------------------------------------------------------- | ------------- |
| Home    | posts and suggested posts, the For you and Following tabs, stories, Suggested for you | feed videos   |
| Explore | the grid and its tabs, while the search box and its results stay                | grid previews |
| Reels   | the Reels tab                                                                   | the player    |

The feed, stories, suggestions, Explore and Reels each have their own switch.
Turning one off puts back what was there, including whether a video was playing
and muted.

Messages, notifications, profiles, search, and a post or reel opened from a link
are never touched.

To keep up with the people you follow, turn on **Allow the Following feed**.
The Following and Favorites feeds then show their posts, with no suggested posts
and no ads, while For you stays blocked. The blocked Home page links straight to
Following. Stories and suggestions keep their own switches there.

## Three ways to flip a switch

**The popup.** A switch for everything, one per section, one to allow the
Following feed, one to hide the in-page card, and one that also takes the
Explore and Reels links out of Instagram's menu while those pages are blocked.
The Following and menu-link switches start off.

**On the page.** A blocked page shows a card with its switch. Turn it off, and a
small Block button at the bottom brings the block back.

**The keyboard.** <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>9</kbd> toggles the
page you are on, or <kbd>⌘</kbd> + <kbd>Shift</kbd> + <kbd>9</kbd> on macOS.
Rebind it at `chrome://extensions/shortcuts`.

## Privacy

Settings stay in the browser's local extension storage. The extension makes no
network requests of its own, and it asks only for `storage`, `activeTab` and
access to `instagram.com`. The Firefox build declares that it collects no data.

## Install

[**Chrome Web Store**](https://chromewebstore.google.com/detail/opffoeibjpnljfefkinppejocemafdnb) —
works in Chrome, Edge, Brave and other Chromium browsers.

[**Firefox Add-ons**](https://addons.mozilla.org/addon/instagram-feed-blocker/) —
awaiting Mozilla's review. Firefox 140 or later, which is where the
collects-no-data disclosure reaches the user.

## Install from source

```sh
pnpm install
pnpm build           # Chromium, into dist/
pnpm build:firefox   # Firefox, into dist-firefox/
```

In Chrome or another Chromium browser, open `chrome://extensions`, turn on
Developer mode and load `dist/` as an unpacked extension. In Firefox, load
`dist-firefox/manifest.json` from `about:debugging` as a temporary add-on. The
Firefox build gets less testing than the Chromium one.

Want to help? Start with [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE)
