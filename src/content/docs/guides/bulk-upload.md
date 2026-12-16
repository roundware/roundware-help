---
title: "Add many contributions at once"
description: "Upload a batch of recordings, photos and texts, with their details from a table or spreadsheet."
---

If you already have recordings, from an earlier project, a workshop or an
archive, you can add them all at once with **Bulk upload**. You give each
file its details in a table, much like a spreadsheet, and Roundware uploads
them for you.

You'll find **Bulk upload…** above the list on **Contributions**. You need
to be an editor, an admin or an owner to use it.

Bulk upload takes you through four steps: **Choose files**, **Add details**,
**Review** and **Upload**.

## 1. Choose files

Drag your files into the window, or use **Choose files…** or **Choose a
folder…**. A folder brings in everything inside it, including folders within
it.

You can add:

- **Recordings:** sound files of any common kind, such as WAV, MP3, M4A or
  FLAC.
- **Photos:** JPEG, PNG, GIF or WebP, up to 20 MB each.
- **Texts:** plain text (.txt) files, up to 256 KB each.

If you've already listed the files' details in a spreadsheet (.xlsx or
.csv), you can add it here too, and the table in the next step is filled in
from it.

Anything that can't be uploaded is listed under **Left out**, with the
reason. Two files with the same name can't both be chosen, because each row
of details is matched to its file by name.

## 2. Add details

Each file gets a row in a table. Only the file name is required; every
other column is optional:

| Column | What it's for |
| --- | --- |
| **Description** | A description of the contribution. |
| A column for each tag category | The contribution's tags. To give more than one, separate them with `;`. |
| **Latitude**, **Longitude** | Where it was recorded. If you give one, give both. |
| **Date recorded** | When it was recorded. If you leave it empty, it's the date you upload it. |
| **Language** | The contribution's language, from your project's languages. |
| **Status** | **Live** (on the map right away) or **Held for review**. If you leave it empty, it's Live. |
| **Attach to** | For a photo or text that goes with a recording: that recording's file name, or the number of a contribution already in your project. |

You can type in the table, or paste cells you've copied from Excel or Google
Sheets. The tag, language and status cells also have dropdowns.

To fill in many rows at once, tick the rows you want (or none, for all of
them), then use the buttons above the table:

- **Use the project's location**, or **Pick on the map…** and click where
  they were recorded.
- **Attach by matching names** puts each photo or text with the recording of
  the same name, so `walk-01.jpg` and `walk-01.txt` go with `walk-01.wav`.
- **Set** a column **to** a value, and press **Apply**.

### Use a spreadsheet

For a large batch, it can be easier to work in your own spreadsheet program:

1. Press **Download template (Excel)** (or **or as CSV**). The Excel template
   has dropdowns for tags, languages and status, and a sheet explaining each
   column.
2. Fill it in, with each file's name in the **File** column.
3. Bring it back with **Fill from a spreadsheet…**, or drop it in with your
   files.

Rows are matched to files by name, and empty cells leave the table as it
is. If your spreadsheet is in another format, such as .xls or Numbers, save
it as an Excel workbook (.xlsx) or CSV first.

## 3. Review

Review lists anything that needs fixing, in plain words: a tag your project
doesn't have, a date in the future, a location that isn't on Earth, or a
photo that's too large. Press **Fix** to go back to that row. Rows with
problems won't be uploaded until they're fixed; the rest can go ahead.

A contribution without a location will still upload, but it won't be on the
map until you give it one. A map shows where everything else will go.

When you're ready, press **Upload**.

## 4. Upload

Roundware uploads a few files at a time, recordings first, and shows each
row's progress. When a contribution is uploaded, its row links to it.

If a file doesn't upload, the others carry on. You can then press **Retry**
to try the ones that didn't, and **Results (CSV)** downloads a list of what
happened to each file. If a recording fails, the photos and texts attached
to it wait with it.

If you close the window while files are uploading, what's already uploaded
stays, and the rest won't be sent.

## Good to know

- **Date recorded** is shown to listeners as when the contribution was
  recorded (or the photo taken, or the text written), and it's what the
  app's date filter uses. It can't be in the future.
- Bulk uploads don't send [notifications](/guides/notifications/): they're
  your own contributions, not participants'.
- Every recording, photo and text counts toward your [plan's
  limit](/guides/plan/) of media items. If you reach it partway through,
  the rest won't upload.
- Your sign-in lasts 8 hours. If it runs out during a long upload, sign in
  again when asked, then choose **Retry**.
