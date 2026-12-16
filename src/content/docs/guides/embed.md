---
title: "Put a recorder on another website"
description: "Embed your project's recorder on your own web page, and choose which sites may show it."
---

You can put your project's recorder on a web page of your own, such as a
podcast's contact page, so that people can record without leaving it. Their
recordings go into your project just as if they'd made them in the app.

The recorder is on **Publish**, under **Advanced → Recording embed**. You
need to be an admin or an owner to set it up, and your project needs to be
[published](/start/publishing/), because the recorder is served from your
project's address.

## 1. Add your site

Under **Sites allowed to show it**, type the site your page is on, such as
`mypodcast.com`, and press Enter or Return. Any page on that site will work,
and so will its subdomains, such as `www.` or `shop.`.

Browsers won't show the recorder anywhere until you add the site your page
is on. This stops other people from putting your recorder on their pages.

## 2. Choose what it asks

Under **What it asks**, tick what the recorder should offer besides
recording:

- **Questions (Filters & Menus):** the same questions your app asks when
  someone records.
- **Location:** lets the participant say where the recording was made.
  Otherwise, recordings are placed at your project's location.
- **Add a photo** and **Add text.**
- **Name and email:** always optional for participants, and only your team
  sees them.

You can also choose:

- **Uploading an audio file:** whether people can upload a file instead of
  recording: **On wide screens (as in the app)**, **Always offered** or
  **Never**.
- **Language:** **The visitor's own**, or one of your project's languages.
- **Layout:** **Horizontal**, **Vertical**, or **By its width**, which
  chooses for itself.
- **Size:** **Compact** or **Comfortable**.
- **Light or dark:** **The project's setting**, **Light**, **Dark**, or
  **Follow the visitor's device**.
- **Height on your page:** the space it takes on your page, in pixels.

Your choices are saved as you make them.

## 3. Try it

Press **Try it** to see the recorder as it will look on a page, narrow or
wide. If it needs more height to show everything, the preview tells you,
and you can press the button it offers to use that height.

The recorder uses your live site's look, wording and language. You can
change its wording in **App Copy**, like the rest of your app's wording.

## 4. Put it on your page

1. Press **Copy code**.
2. Paste the code into your page where you want the recorder. Most website
   builders have an “HTML” or “Embed” block for this.

Keep the code as it is. Without its `allow="microphone; camera"`, browsers
won't let the recorder record or take photos, and its script lets the
recorder open its questions and details over your page. Your page needs to
be on `https://`.

## What participants see

Participants record (or upload) their recording, answer any questions, add
anything else you've offered, and press **Submit**. If your project has a
legal agreement, they're asked to agree to it first. Nothing is sent until
they press Submit.

Whether a new recording is heard right away follows your project's
**Publish new contributions automatically** setting, as it does in the app.
You can [get an email](/guides/notifications/) about each one.

## Good to know

- The code shows your **live site**. To try changes before you update the
  live site, put your test site's address in the code instead (the card
  shows how). Recordings made there are tests.
- If your project reaches its [plan's limit](/guides/plan/) and
  contributions are paused, the recorder says so instead.
- To change how the recorder looks beyond these choices, you can use
  **Custom CSS** in **Look & Feel**, on a paid plan.
