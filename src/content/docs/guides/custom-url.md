---
title: "Use your own web address"
description: "Make your live site answer at an address of your own, like stories.mypodcast.org."
---

Your published project's live site can also answer at an address of your
own, such as `stories.mypodcast.org`. Its Roundware address keeps working,
and the test site stays on the Roundware address.

**Before you start**, you need:

- a project that's [published](/start/publishing/)
- a paid plan
- a domain of your own, and access to its DNS settings (at your registrar, or
  wherever the domain's DNS is hosted, such as Cloudflare)

The address has to be a **subdomain** of your domain, like
`stories.mypodcast.org`, not the domain itself (`mypodcast.org`).

## Connect your address

1. In the Admin, open **Publish** and find **Custom URL**.
2. Type your address in **Your address**, then **press Enter or Return** (or
   click **Connect**) to save it. Until you do, nothing is saved.
3. The card now shows a DNS record to add, like this:

   | Type | Name | Target (or value) |
   | --- | --- | --- |
   | CNAME | `stories` | `your-name.roundware.app` |

4. Add that record at your domain's DNS provider. Some providers want the
   full name, `stories.mypodcast.org`, in the Name field instead of just
   `stories`.
5. Back on Publish, press **Check now**.

When the record is found, the card says **Connected**. The first visit to
your address can take a few seconds while its security certificate is made.

## If it says it doesn't point here yet

DNS changes can take a few minutes, sometimes a few hours, to reach
everywhere. Wait a while and press **Check now** again.

If it still doesn't connect, check the record:

- **Type** is CNAME.
- **Target** is exactly the address shown on the card.
- **On Cloudflare**, the record is set to **DNS only** (the grey cloud), not
  Proxied (the orange cloud). A proxied record can't get its security
  certificate.

## Change or remove it

A project has one address of your own at a time.

- **Change** replaces it with another. Add the DNS record for the new
  address, then press **Check now**.
- **Remove** stops your address from answering. The Roundware address keeps
  working.
- **Unpublishing** the project removes your address too.

You can delete the DNS record at your provider once the address is removed.
