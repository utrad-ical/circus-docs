---
title: Creating a Case
---

A **case** brings together one or more series and your annotations for a project. For example, you can put two reconstructions of the same CT scan in one case and mark the same landmark on each.

The **project** determines which tags and attributes you can use. You need **Read** and **Write** for the project and access to the domain of each series.

## Creating a New Case

1. Find the first series in [](/docs/users/series-search). Open its "…" menu and choose "New Case", or click "New Case" on Series Detail.
1. Check the [image range](/docs/users/series-search#choosing-an-image-range). To include another series, click "Add Series" and select it.
1. Choose the project. If the project defines tags, you can assign one now.
1. Click "Create case for" followed by the project name. The [](/docs/users/case-detail) opens.

![New Case with a chest CT series, the Lung CT Study project and the Needs review tag selected.](./new-case.png)

## What a Case Contains

In this example, a reader marks a branch point and another reader refines the outline. Each save creates a **revision**. You can return to the first outline even after the second reader has saved a new one.

<figure>

![Two saved revisions of one case refer to the same CT series. Each has its own labels and attributes. The Reviewed tag belongs to the case.](./case-revisions.svg)

<figcaption>

The project defines the available fields. The readers fill in the values for each case and label.

</figcaption>

</figure>

You can add a series later in the editor. Everyone who needs to open the case must have access to all domains used in its revision history.
