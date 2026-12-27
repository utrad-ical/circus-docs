---
title: Editing Voxel Labels
---

A **voxel label** marks a region in a 3D volume. You paint the voxels that belong to the region. Each view shows a slice through the same label.

## Painting a Region

In the [](/docs/users/case-detail), select the series, open the arrow next to "Add" and choose the voxel label. Keep that label selected while you paint. Saving the result requires **Write** for the project.

![A reader traces the branches of a vessel in red with a brush width of 3. The yellow circle is a separate ellipsoid label.](./paint.png)

| Tool         | Key                             | Action                                   |
| ------------ | ------------------------------- | ---------------------------------------- |
| Brush        | <kbd>B</kbd>                    | Paint along a stroke.                    |
| Eraser       | <kbd>E</kbd>                    | Erase along a stroke.                    |
| Bucket       | <kbd>Shift</kbd> + <kbd>B</kbd> | Fill a connected unpainted region.       |
| Bucket Erase | <kbd>Shift</kbd> + <kbd>E</kbd> | Clear a connected painted region.        |
| Wand         | <kbd>M</kbd>                    | Grow a region based on image intensity.  |
| Wand Erase   | <kbd>Shift</kbd> + <kbd>M</kbd> | Erase a region based on image intensity. |

Use the width menu beside the eraser to change the brush size. Wand and Wand Erase become available once the whole volume has loaded. Their settings let you adjust the reference value, threshold and maximum distance.

## Processing Voxel Labels

Select a voxel label and open the "…" menu above the label list.

<figure>

![The original region has a small hole. Hole filling closes it, erosion makes the hole larger and dilation expands the region.](./voxel-processing.svg)

<figcaption>

Each operation starts with the same yellow region. Hole filling leaves its outer boundary intact. Erosion and dilation change both boundaries, here using a 3 × 3 square on one slice.

</figcaption>

</figure>

### Interslice Interpolation

For a structure that extends across many slices, paint it on a few slices first. Choose "Interslice interpolation" and select the orientation you painted in. CIRCUS estimates the region on the empty slices between painted ones.

<figure>

![In Single mode, a region painted on slices 10 and 14 shifts gradually across the three intermediate slices.](./interpolation.svg)

<figcaption>

**Single** aligns the centers of the painted regions before estimating the intermediate shapes. Here the same structure moves to the right from slice 10 to slice 14.

</figcaption>

</figure>

Use **Multiple** when the label contains separate regions. It interpolates in place. If the regions on two slices are far apart, an intermediate slice can be empty. Check the result and correct it with the brush or eraser.

### Connected Component Labeling

"CCL" splits disconnected regions into separate labels. Choose 6 neighbors to connect voxels that share a face, or 26 to include edges and corners. You can limit how many of the largest regions to separate and group the remainder together.

### Hole Filling

Choose 2D to fill holes on each slice in the selected orientation. Choose 3D to fill cavities enclosed in the volume. An opening on another slice can leave a cavity connected to the outside in 3D.

### Erosion and Dilatation

"Erosion" shrinks a region. "Dilation" expands it. Choose the shape and size of the neighborhood used for the operation.

### Boolean Operations

Select a second voxel label on the same series. Use "Add" to combine the two regions, "Intersect" to keep their overlap, or "Subtract" to cut the second region out of the first.

Review the processed labels and [save a revision](/docs/users/case-detail#saving-a-revision) to keep your work.
