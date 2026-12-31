---
title: Importing Series
---

For occasional uploads, use **Series Import** in your browser. For repeated imports, use **CIRCUS CLI**. A scanner or PACS can also send images directly to CIRCUS via **DICOM C-STORE**.

![DICOM files from your computer reach CIRCUS through the browser or circus-cli. A scanner or PACS sends images via C-STORE to the optional DICOM Storage Server.](./dicom-import.svg)

<Note>

You need permission to import images from your computer. If you cannot find "Series Import" or select the destination you need, ask your administrator.

</Note>

## Importing DICOM Files via Browser

1. Select "Series" → "Series Import".
1. Under **Upload Domain**, choose where to upload the images. Anyone with access to that domain can view them.
1. Click "Select Files" or "Select Folder", or drag the files or folders into the box. You can also upload a ZIP or `.tar.gz` archive of DICOM files.
1. Click "Upload" and keep the page open until you see the import summary.

![Series Import with chest-ct.zip selected for upload to the study-a domain.](./upload.webp)

The summary shows how many files CIRCUS imported, skipped or failed to import. It lists the reasons for skipped or failed files. Open "Series Search" to check the imported series.

## Importing Files with circus-cli

[Connect circus-cli to CIRCUS](/docs/users/circus-cli#connecting-to-circus) with a permanent access token. For example, to import the folder `./dicom` into the `study-a` domain, run the following command.

```bash
circus-cli series import --domain study-a ./dicom
```

Omit `--domain` to [choose a destination](/docs/users/circus-cli-reference#circus-cli-series-import) if you have more than one.

## Sending Images from a Scanner or PACS

DICOM C-STORE lets you send images directly from a scanner or PACS to CIRCUS without first saving the files on your computer.

If your site forwards images automatically, check [](/docs/users/series-search) first. To send images manually, select the series on the scanner or PACS and choose CIRCUS as the destination.

<Note>

Your administrator needs to [set up the DICOM Storage Server](/docs/admin/importing-dicom#dicom-storage-server-optional) and add CIRCUS as a destination on the scanner or PACS. You do not need a personal access token.

</Note>

## File Limits and DICOM Formats

For uploads from a browser or `circus-cli`, CIRCUS applies the following limits. Your site may have additional upload limits.

| Item                  | Limit                                                                                                                      |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Files per upload      | No fixed limit. The browser shows only the first 10 file names.                                                            |
| Total upload size     | No fixed limit, including for ZIP and `.tar.gz` archives.                                                                  |
| Individual DICOM file | **200 MiB** by default. For archives, this applies to each file after extraction. Your administrator can change the limit. |

Use DICOM Part 10 files with the `DICM` prefix. The file extension does not matter. CIRCUS skips non-DICOM files and `DICOMDIR`. If you have a DICOM disc, select the folder containing the images.

### Viewing Imported Images

An import can succeed even if the viewer cannot display the images. Use **single-frame** images. The viewer supports 8-bit and 16-bit grayscale images and uncompressed 8-bit RGB images. It reads uncompressed Little Endian data (Implicit or Explicit VR) and JPEG Lossless (Process 14 or 14 SV1). It cannot display multi-frame images, JPEG 2000 or RLE.

### Adding Images to a Series

Each image needs a valid **Study Instance UID**, **Series Instance UID** and **Instance Number**. Use a distinct instance number for each image in a series. Reusing a number can overwrite the existing image, even if the file name differs.

To add images to a series, use its original domain. CIRCUS rejects imports of the same Series Instance UID into another domain. If you anonymize the images, keep the Series Instance UID consistent within each series and distinct across series.
