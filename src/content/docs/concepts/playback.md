---
title: "How playback works"
description: "What plays when: where a listener is, which contributions are near, how tracks choose, and how speakers fade."
---

What a listener hears is worked out by your app, moment by moment, from
where they are, the filters they've chosen and your project's settings.
This page explains how. For the settings themselves, see
[Playback](/start/playback/), and for the two types of audio, see
[Audio types](/concepts/audio-types/).

## Where the listener is

Everything starts from a point on the map: where the listener is listening.

- **Walking:** on a phone, your app can follow the listener's location as
  they move around.
- **On the map:** anyone can also listen from anywhere, by moving the map.
  The center of the map is then where they're listening.

## Which contributions are near

A contribution can play when it's near the listener's point:

- **When walking,** "near" means within your project's **Recording radius**
  (in Project Settings, under Recording Settings), measured from the
  contribution to the listener.
- **On the map,** the circle in the middle of the map shows what's near.
  Zooming in or out changes its size.

On top of that, a contribution plays only if it matches the filters the
listener has chosen. See [Tags, filters and menus](/concepts/tags/).

## How tracks choose what's next

Your project's playback tracks each play one contribution at a time, with a
silence in between. When a track is ready for the next one, it looks at the
contributions that are near and match the filters, and chooses the one
that's been played least. Among those, **Playback Ordering** in Project
Settings decides: **Random** picks at random, **By Weight** picks the
highest weight first, and **By Likes** picks the most liked first. Each
listening session can like a contribution once.

- **Repeat Recordings** off: each contribution plays only once while a
  listener is listening.
- **Repeat Recordings** on: a contribution can play again, but not until
  its **Banned duration** has passed (10 minutes unless you change it).
- **Only play contributions tagged** limits a track to certain tags.

Once every contribution nearby has played and none can play again yet,
**Repeat Mode** in Project Settings decides what happens. With **Stop**,
the track waits, and tries again as soon as the listener moves or changes a
filter. With **Continuous**, the track starts over with the contributions
nearby, least played first, even if Repeat Recordings is off or their
Banned duration hasn't passed.

With several tracks, several contributions can be heard at once. Each
track's ranges for duration, silence, fades and pan position give each
contribution a slightly different treatment.

## How loud a speaker is

A speaker's volume depends on where the listener is in its shape:

- **Inside the attenuation border,** it plays at the top of its
  **Volume Range**.
- **Between the attenuation border and the edge of the shape,** it fades
  evenly down to the bottom of its Volume Range.
- **Outside the shape,** it stays at the bottom of its Volume Range. That's
  why the bottom is usually zero: anything higher can be heard everywhere.

**Attenuation distance** is how far in from the edge the attenuation border
sits, in meters. A speaker that **Plays everywhere** has no shape, and plays
at the top of its Volume Range wherever the listener is.

## Out of range

A listener is **in range** when they're inside a speaker's shape, or within
your project's **Out of Range Distance** of one. When they aren't, your app
tells them, with your project's out of range message. What plays doesn't
change.

- A speaker that plays everywhere means no one is ever out of range.
- An Out of Range Distance of 0 turns the message off.
- **Hold contributions made out of range** uses the same rule to hold
  recordings made out of range for your review. See
  [Participants and their recordings](/concepts/participants/).

## More detail

- **Fade Out When Filtered:** when a playing contribution stops being
  available, for example because the listener has walked away from it or
  changed a filter, this fades it out instead of letting it finish.
- **Only audio is part of the mix.** Photos and text bundled with a
  recording don't change what plays.
