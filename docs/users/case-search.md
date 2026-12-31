---
title: Case Search
---

Select "Case" → "Case Search". Each row represents one case.

A case can have several **tags**, and each revision can have one **status**. If the project uses [revision statuses](/docs/users/case-detail#saving-a-revision), the list shows the status of the latest saved revision.

## Finding Cases to Review

To find cases awaiting review, use "Add filter" or enter `status:review` in the [text editor](/docs/users/search-conditions).

You can combine a status with a tag. For example, `tag:Teaching status:approved` finds cases tagged <Tag>Teaching</Tag> whose latest revision is marked <RevisionStatus>Approved</RevisionStatus>.

If you already have a series open, click "Related Cases" on Series Detail to find cases that use it.

Click a row to open the [](/docs/users/case-detail). To keep a personal set of cases for your next reading session, use [My List](/docs/users/search-preset#my-list).

## Updating Tags

Tags are shared with everyone who can view the case. To update several cases, select their checkboxes and open the tag menu above the results. Click **+** to add a tag or **−** to remove it. You must be able to edit all selected cases.

![Three cases with Review, Approved and Draft statuses. The tag menu offers Teaching and Follow-up.](./cases.webp)

Changing tags takes effect immediately and leaves the revision history unchanged.

## Exporting Cases

Select the cases, open the "…" menu above the results and choose [Export as MHD](/docs/users/case-detail#exporting-data). This exports the latest saved revision of each selected case.

## Deleting a Case

If you have permission, open the case's "…" menu in Case Search or My Case List and choose "Delete Case". This permanently deletes all revisions and annotations. The original DICOM images remain.

If the case is in a [My List](/docs/users/search-preset#my-list), deletion is blocked unless you select **Force deletion**. This removes the case from every user's lists.
