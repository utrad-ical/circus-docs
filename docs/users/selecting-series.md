---
title: Selecting Series and Image Ranges
---

Use the **Series** panel to choose which series to include and which images to use from each one. For example, a case can include both the lung and soft tissue reconstructions of a chest CT.

## Selecting Series

In <DB /> [New Case](/docs/users/new-case#creating-a-new-case) and <CS /> [New Job](/docs/users/managing-jobs#creating-a-new-job), the series you started with appears in the first row. When [downloading a volume](/docs/users/series-search#starting-new-work) from Series Search, expand **Series** to see the same controls.

1. Click "Add Series" to list series from the same study. If you have permission to view patient information, you can switch to "the same patient" to include other studies.
1. Click "Add" beside each series you want. All series in a case or job must belong to the same domain.
1. Check the order in the upper list. Each new series goes at the end. For CAD jobs, follow the plug-in's **Input requirements** for each position.

![Two CT reconstructions selected in the upper list. The lower list shows series from the same study.](./select-series.webp)

Click **×** to remove a series from the selection. At least one series must remain.

In the [Case Editor](/docs/users/case-detail#marking-a-finding), click "Add series" to reopen the list. You need permission to change the series. If a series already has labels, you cannot remove it or change its image range.

## Choosing an Image Range

The **Images** column shows the available image numbers. The **Range** column shows which images to use. With "auto", CIRCUS selects the first continuous block. In the example above, this gives images 1–40 for the lung series and 1–96 for the soft tissue series.

Click the button in **Range** to change the selection. Set **Start** and **End** to the first and last images you want. **Delta** is the step between image numbers. Check the preview and click "OK".

![Selecting the second block of images, from 51 to 96, with a step of 1.](./range.webp)

| Start | End | Delta | Selected images   |
| ----- | --- | ----- | ----------------- |
| 51    | 96  | 1     | 51, 52, 53, …, 96 |
| 1     | 40  | 3     | 1, 4, 7, …, 40    |
| 40    | 1   | -1    | 40, 39, 38, …, 1  |

Use "Flip start/end" to reverse the order or "Remove Partial Volume" to return to "auto".
