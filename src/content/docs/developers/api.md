---
title: "The Roundware API"
description: "When you'd use the API, how to sign in to it, and where its documentation is."
---

Everything the Admin and your project's app do, they do through the
Roundware API. You can use it too, from your own code.

**[The API documentation](https://roundware.org/api/v3/)** lists every call,
with examples in several programming languages and a way to try each one.
It's generated from Roundware's own code, so it matches what the server does.

:::note
The documentation is a draft until Roundware v3 is released.
:::

## When you'd use it

- **Your own app or installation:** a kiosk in a gallery, a custom player,
  or a phone app of your own that listens to and records into your project.
- **Bringing content in:** importing a collection of recordings, with their
  locations and tags, from another system.
- **Getting content out:** reading your project's contributions and their
  details for an archive, a map of your own, or research.

For a few recordings at a time, Bulk upload and Export list on
**Contributions** may be all you need. See
[Add many contributions at once](/guides/bulk-upload/).

## Two kinds of calls

- **Public calls** need no sign-in. They're what your project's app uses:
  listening, recording, and reading the project's tags and speakers. They
  name the project by its id.
- **Team calls** manage your project's content, as the Admin does. They need
  a team member's sign-in, and your organization's slug.

## What you'll need from the Admin

| | Where to find it |
| --- | --- |
| **Your project's id** | The number after `/project/` in the Admin's address when the project is open, as in `admin.roundware.app/project/108/…`. |
| **Your organization's slug** | **Organization → Settings**, shown as “Slug”. |
| **A sign-in** | Your own Admin email address and password. A team call can do whatever your [role](/guides/team/) lets you do in the Admin. |

The documentation's introduction shows how to sign in and send these with
each call.

## Trying calls safely

Calls made through the API act on your real project, just as the Admin
does: a deleted contribution is deleted. Try things in a project made for
testing first.

## Running Roundware yourself

Roundware is open source. To run a Roundware server of your own, see
[roundware.org](https://roundware.org). The API documentation covers what a
self-hosted server offers too; a few calls that belong to the hosted service
at roundware.app, such as billing and publishing, are left out of it.
