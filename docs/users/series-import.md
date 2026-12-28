---
title: Importing Series
---

Use Series Import to upload DICOM files from your computer. If a scanner or PACS already sends images to CIRCUS, look for them in [](/docs/users/series-search) first.

## Importing DICOM Files via Browser

1. Select "Series" → "Series Import".
1. Under **Upload Domain**, choose where to upload the images. Anyone with access to that domain can view them.
1. Click "Select Files" or "Select Folder", or drag the files or folders into the box. You can also upload a ZIP or `.tar.gz` archive of DICOM files.
1. Click "Upload" and keep the page open until you see the import summary.

![Series Import with chest-ct.zip selected for upload to the study-a domain.](./upload.png)

The summary shows how many files CIRCUS imported, skipped or failed to import. It lists the reasons for skipped or failed files. Open "Series Search" to check the imported series.

<Note>

CIRCUS identifies a series by its **Series Instance UID**. To add images to a series, choose its original domain. CIRCUS rejects uploads of the same Series Instance UID to another domain. If you anonymize the images, keep the UID consistent within each series and distinct across series.

</Note>

For repeated uploads, you can also [import folders with circus-cli](/docs/users/circus-cli#circus-cli-series-import).
