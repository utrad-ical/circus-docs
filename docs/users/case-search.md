---
title: Case Search
---

Select "Case" → "Case Search". Each row shows a case and its tags. If the project uses [revision statuses](/docs/users/new-case#tags-revision-status-and-attributes), the row also shows the status of the latest saved revision.

## Finding Cases to Review

To find cases awaiting review, use "Add filter" or enter `status:review` in the [text editor](/docs/users/search-conditions).

You can combine a status with a tag. For example, `tag:Teaching status:approved` finds cases tagged <Tag>Teaching</Tag> whose latest revision is marked <RevisionStatus>Approved</RevisionStatus>.

If you already have a series open, click "Related Cases" on Series Detail to find cases that use it.

Click a row to open the [](/docs/users/case-detail). To keep a personal set of cases for your next reading session, use [My List](/docs/users/search-preset#my-list).

## Updating Tags in Bulk

Select the cases using the checkboxes, then open **Tags** above the results. You need permission to edit all selected cases.

![Three cases with Review, Approved and Draft statuses. The tag menu offers Teaching and Follow-up.](./cases.webp)

Click **+** to add a tag or **−** to remove it. The change applies immediately to all selected cases.

## Exporting Cases

Select the cases, open the "…" menu above the results and choose [Export as MHD](/docs/users/case-detail#exporting-data). This exports the latest saved revision of each selected case.

## Deleting a Case

If you have permission, open the case's "…" menu in Case Search or My Case List and choose "Delete Case". This permanently deletes all revisions and annotations. The original DICOM images remain.

If the case is in a [My List](/docs/users/search-preset#my-list), deletion is blocked unless you select **Force deletion**. This removes the case from every user's lists.
