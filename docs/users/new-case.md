---
title: Creating a Case
---

A **case** brings together one or more series and your annotations for a project. For example, you can put two reconstructions of the same CT scan in one case and mark the same landmark on each.

The **project** determines which label types, tags, revision statuses and attributes are available.

## What a Case Contains

When you create a case, CIRCUS records your selection of series and image ranges as **revision #0**. Each time you [save in the Case Editor](/docs/users/case-detail#saving-a-revision), CIRCUS adds a revision. You can reopen any revision to see the annotations and attribute values saved at that point.

<figure>

![The Teaching tag applies to both revisions. Revision 1 shows an ellipsoid, Review and a scan quality of Good. Revision 2 shows a voxel label, Approved and a scan quality of Fair.](./case-revisions.svg)

<figcaption>

One reader marks a vessel branch and saves revision 1 for **Review**. A second reader traces the branch more precisely, revises the scan quality rating and saves revision 2 as **Approved**.

</figcaption>

</figure>

### Tags, Revision Status and Attributes

| Field                | Purpose                 | Example                                  | Saved per revision? |
| -------------------- | ----------------------- | ---------------------------------------- | ------------------- |
| **Tags**             | Classify a case         | <Tag>Teaching</Tag> <Tag>Follow-up</Tag> | No                  |
| **Status**           | Track review progress   | <RevisionStatus>Review</RevisionStatus>  | Yes, if enabled     |
| **Case attributes**  | Describe the whole case | Scan quality: Good                       | Yes                 |
| **Label attributes** | Describe one finding    | Side: Right                              | Yes                 |

You can [add or remove tags](/docs/users/case-search#updating-tags) without saving a revision. Changes are visible to everyone who can view the case and leave no record in the revision history. To organize cases for your own use, try [My List](/docs/users/search-preset#my-list).

When you reopen revision 1, you see the **current tags**. The status is still <RevisionStatus>Review</RevisionStatus> and the scan quality is still **Good**. [Case Search](/docs/users/case-search) shows the latest status, <RevisionStatus>Approved</RevisionStatus>.

## Creating a New Case

<Note>

You need permission to create cases or change their series. If you can annotate existing cases but cannot create one, ask your administrator.

</Note>

1. Find the first series in [](/docs/users/series-search). Open its "…" menu and choose "New Case", or click "New Case" on Series Detail.
1. Check the [series and image ranges](/docs/users/selecting-series). Use "Add Series" to include another series from the same domain.
1. Choose the project. If the project defines tags, you can assign one now.
1. Click "Create case for" followed by the project name. The [](/docs/users/case-detail) opens.

![New Case with a chest CT series, the Lung CT Study project and the Teaching tag selected.](./new-case.webp)
