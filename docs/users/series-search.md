---
title: Series Search
---

Open "Series" → "Series Search" to find images you can view. Each row represents one DICOM series. The **Domain** column shows which domain controls access to it.

## Filtering the Results

Click "Add filter", choose a field and set its value. For example, set **Modality** to CT and **Series description** to start with `Chest`. The results update as you edit the filters.

![Series Search with two filters and the action menu open on a chest CT series.](./actions.webp)

Click a filter to change it or its × to remove it. Use "Add group" to combine alternatives, such as CT or MR, with the rest of your filters. To enter a query directly, see [](/docs/users/search-conditions).

Above the results, you can change the number of items per page, refresh interval and sort order. Use the bookmark to [save a search preset](/docs/users/search-preset). Case Search and Plug-in Job Search work the same way.

Patient names and IDs appear as "(masked)" unless you have permission to view them and turn on [Show personal info](/docs/users/user-preference#patient-information).

## Checking the Images

Click a row to open **Series Detail**. Scroll through the images with the mouse wheel or the scroll bar. Use the toolbar to zoom, pan, change the window or fit the image to the viewer.

![Series Detail showing an axial CT image, acquisition parameters and links to related cases and jobs.](./series.webp)

For a 3D series, switch between axial, sagittal and coronal views to check the same volume from different directions. Use the expand button for a larger viewer.

If the image numbers are discontinuous, use "Preview range" to inspect each block. This changes only the preview. Choose the [input range](/docs/users/selecting-series#choosing-an-image-range) separately when creating a case or job.

"Related Cases" and "Related Jobs" find existing work that uses this series. You will see only the cases and jobs you can access.

## Starting New Work

From Series Detail or the "…" menu in the search results, choose <DB /> [New Case](/docs/users/new-case) to annotate the series or <CS /> [New Job](/docs/users/managing-jobs) to run CAD.

In the same menu, you can copy the series and study UIDs or choose "Download" to save the images in CAD input format. Expand **Series** to [select series and image ranges](/docs/users/selecting-series) before downloading. The available actions depend on your permissions.

Administrators can use "Change Domain" to [move the series](/docs/admin/importing-dicom#moving-series-between-domains).

## Deleting a Series

If you have permission, open the series' "…" menu in Series Search or My Series List and choose "Delete Series". This permanently deletes the series and its DICOM images.

If the series is in a [My List](/docs/users/search-preset#my-list), select **Force deletion** to remove it from every user's lists and delete it. A series used by any case revision or CAD job cannot be deleted, even if the job was cancelled or invalidated.
