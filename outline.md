# Roundware help site: outline

Draft, 2026-12-15, for Halsey to edit. Page titles, a line on what each
covers, and where its material comes from.

**Status (2026-12-15):** the Starlight site is set up here, with a page for
each ★ (plus Languages and Plan, which the Admin's "?" links need), each
marked "Not written yet". In git, on GitHub at roundware/roundware-help (private, 2026-12-16). Live at
help.roundware.app (Netlify site rwhelp, 2026-12-16), deployed on each push to main.

**Drafted (2026-12-15), for Halsey to edit:** Publishing (video page),
Use your own web address, Go back to an earlier version, and Test site,
live site and versions. All seven video pages show their video.

**Drafted (2026-12-16), for Halsey to edit:** the text versions of the other
six video pages, written in the style of Halsey's Publishing edit, with the
Admin's own labels. Publishing is edited (Halsey, 2026-12-16).

**Drafted (2026-12-16), for Halsey to edit:** all of How Roundware works.
Contributions and speakers is now Audio types (/concepts/audio-types; the old
address redirects), with video 5's two-kinds-of-audio scene as a live,
step-through animation (src/components/AudioLayers.astro).

**Drafted (2026-12-16), for Halsey to edit:** the five remaining ★ guides:
Add many contributions at once, Hear about new contributions, Put a recorder
on another website, Invite your team, and Your plan and its limits. Every ★
page now has text; the guides without a ★ come later.

**Who it's for:** the people who build and run projects in the Admin.
Participants get help inside the web app (its Help and Info buttons);
developers get the API docs, linked from here.

**First pass:** the pages marked ★ (about 25). The rest grows from the
questions people actually ask.

**Address:** help.roundware.app (Halsey, 2026-12-15). Page addresses are given below
because the Admin will link to them, so they should stay put once used.

---

## Home `/`

What Roundware is, in a paragraph; "Start here" with the seven videos;
search. Links to the four sections below.

## Getting started: the videos `/start/…`

One page each: the video, a short text version with a few screenshots, and
"More detail" for what the video skipped. The text is written fresh, not
the captions, so it reads as a page.

1. ★ **Finding your way around** `/start/finding-your-way-around`:
   signing in, choosing a project, the menu.
2. ★ **Creating your first project** `/start/creating-your-first-project`:
   the wizard and its templates.
3. ★ **Tags and Filters & Menus** `/start/tags-filters-and-menus`
4. ★ **Managing contributions** `/start/managing-contributions`
5. ★ **Playback** `/start/playback`: speakers, Playback Settings,
   Audio Lab.
6. ★ **Look & Feel** `/start/look-and-feel`
7. ★ **Publishing** `/start/publishing`: Test App and Publish.

## Concepts: how Roundware works `/concepts/…`

The ideas behind the screens, which no single screen shows. Short, with a
diagram where one helps (like video 5's).

- ★ **How a project fits together** `/concepts/projects`: organizations,
  projects, the web app participants use, the Admin, and the API.
- ★ **Audio types** `/concepts/audio-types` (was Contributions and speakers):
  the two kinds of audio, and how each is heard.
- ★ **Tags, filters and menus** `/concepts/tags`: tag categories, tags,
  and how Filters & Menus turn them into the questions participants answer
  and the filters listeners use.
- ★ **How playback works** `/concepts/playback`: what plays when, the
  attenuation border, fades, a speaker's range. (Looping mode gets a
  section once it's public.)
- ★ **Test site, live site and versions** `/concepts/test-and-live`: the
  two addresses, what "Update live site" does, versions, test
  contributions.
- ★ **Participants and their recordings** `/concepts/participants`: who
  owns a recording, held and live contributions, withdrawing. Taken from
  the legal documents, not reworded beyond them.
- **Team roles** `/concepts/roles`: viewer, editor, admin, owner; who can
  do what.
- **Languages** `/concepts/languages`: a project in several languages,
  and where each text is translated.

## How to… `/guides/…`

One task per page, as steps. Grouped like the Admin's menu.

**Content**
- ★ **Add many contributions at once** `/guides/bulk-upload`: Bulk
  upload, and the date recorded.
- ★ **Hear about new contributions** `/guides/notifications`
- **Share a contribution** `/guides/sharing`
- **Review contributions before they go live** `/guides/review`: holding
  contributions, releasing or hiding them.

**Design**
- **Translate your project** `/guides/translate`
- **Use your own map markers** `/guides/map-markers`
- **Add your own CSS** `/guides/custom-css`

**Launch**
- ★ **Use your own web address** `/guides/custom-url`: a subdomain of
  your domain, pressing Enter or Return to save it, the DNS record, "DNS
  only" on Cloudflare, Check now.
- ★ **Put a recorder on another website** `/guides/embed`: the recording
  embed and allowed sites. (A video is planned: tutorials README, Later.)
- ★ **Go back to an earlier version** `/guides/versions`
- **Take a site offline and keep its address** `/guides/site-offline`:
  the Live site and Test site switches, versus Unpublish.
- **Clear out test contributions** `/guides/test-contributions`
- **Watch a project grow** `/guides/time-machine`

**Organization**
- ★ **Invite your team** `/guides/team`: inviting, roles, removing.
- **Duplicate a project** `/guides/duplicate`
- **Change your email address or password** `/guides/account`
- **Your plan and its limits** `/guides/plan`

## The Admin, page by page `/admin/…` (later)

One short page per Admin page: what it's for, what's on it, links to the
guides and concepts above. Field detail only where people get stuck; the
Admin's own helper text covers the rest. This is the part to grow last.

Dashboard · Contributions · Speakers · Notifications · Look & Feel ·
App Copy · Audio Lab · Playback Settings · Tags · Filters & Menus ·
Project Settings · Test App · Publish · Activity (Participants, Sessions,
Listen History, Events) · Advanced (Timed Assets, Tag Categories,
Languages) · Organization (Team, Settings, Plan)

## For developers `/developers/…`

- ★ **The Roundware API** `/developers/api`: when you'd use it (your own
  app, a kiosk, importing), and a link to the API docs at
  roundware.org/api/v3. Those are generated from the server's code, so
  they aren't rewritten here.

---

## Help in the Admin

**Built (2026-12-16, admin `dev`):** the "?" went in the top bar rather
than beside each title (the Admin's pages don't show their title there),
and opens the help for whichever page is open. The map is
`src/utilities/help.ts`; `npm run check:help` checks it covers every menu
page and that each address is live. The "Learn more" links are a "?"
beside each card's title. Help is in the menu. Not yet: videos on empty
pages.

**"?" beside each page title**, linking to its help. One map in the
Admin's code, page → help address, with a test that every page has one.
Until the page-by-page section exists, each points at the nearest video or
guide:

| Admin page | Help page |
|---|---|
| Dashboard, and the menu | `/start/finding-your-way-around` |
| New project (wizard) | `/start/creating-your-first-project` |
| Tags, Filters & Menus, Tag Categories | `/start/tags-filters-and-menus` |
| Contributions | `/start/managing-contributions` |
| Speakers, Playback Settings, Audio Lab | `/start/playback` |
| Look & Feel, App Copy | `/start/look-and-feel` |
| Test App, Publish | `/start/publishing` |
| Notifications | `/guides/notifications` |
| Team | `/guides/team` |
| Plan | `/guides/plan` |
| Languages | `/concepts/languages` |
| Activity pages, Timed Assets, Settings | Help home, until they have pages |

**"Learn more" links** on the cards that carry an idea:

- Speakers, a speaker's shape and attenuation border → `/concepts/playback`
- Publish → Web address (two addresses) → `/concepts/test-and-live`
- Publish → Custom URL → `/guides/custom-url`
- Publish → Live site and Advanced → Versions → `/guides/versions`
- Publish → Recording embed → `/guides/embed`
- Contributions → Bulk upload → `/guides/bulk-upload`

**Help in the menu**, at the bottom with Terms and Privacy: the help
site's home.

**Videos on empty pages:** "No speakers yet: watch the 2-minute video on
playback", and the same on an empty Contributions, Tags, and Filters &
Menus.

**Later:** a "Getting started" checklist on the dashboard, through the
seven videos.

---

## Decided (Halsey, 2026-12-15)

- **Address:** help.roundware.app.
- **Videos:** self-hosted MP4 with captions, no third-party player
  (Halsey, 2026-12-15). `tools/videos.mjs` copies each render in with
  WebVTT captions and a poster; `src/components/Video.astro` plays it.
  The MP4s are served from the `roundware-saas` Space's CDN, under
  `help/videos/` (Halsey, 2026-12-15); captions and posters from this site.
- **Tool:** Starlight (Astro's docs theme; MIT, as are Astro and its
  search, Pagefind). Markdown files, a sidebar and search built in, on
  Netlify.

## To decide

- **Screenshots:** taken by the same scripts as the videos, so they can be
  retaken when a screen changes.
