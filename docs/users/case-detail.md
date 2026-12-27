---
title: Case Editor
---

Open a case from [](/docs/users/case-search) to review the images and annotations. You can inspect earlier revisions with **Read** for the project. To save changes, you also need **Write**.

![Case Editor with a yellow ellipsoid around a vessel branch in four views.](./editor.png)

The four views show the same branch point in different planes. On the left, **Series / Labels** lists the findings for each series. **Case Attributes** applies to the entire case.

## Using the Viewer

Scroll with the mouse wheel or a viewer's scroll bar. To change what happens when you drag on an image, choose a tool in the toolbar or press its shortcut.

| Tool   | Key          | Action                             |
| ------ | ------------ | ---------------------------------- |
| Paging | <kbd>P</kbd> | Move through slices.               |
| Zoom   | <kbd>Z</kbd> | Magnify or reduce the image.       |
| Hand   | <kbd>H</kbd> | Pan the image.                     |
| Window | <kbd>W</kbd> | Adjust the window width and level. |

Open the menu next to Window to choose a preset or enter the width and level. The image updates as you type. Press <kbd>Esc</kbd> to restore the values you started with.

### Arranging the Views

For a 3D volume, the default layout shows axial, sagittal, coronal and oblique views. The colored reference lines show where the other planes intersect the image. Drag a line to move the corresponding plane. Use "Rotate" in the oblique view to change its angle.

- Use the grid menu to switch layouts. Use the "…" menu above a view to change its plane.
- Drag a view by its title bar to move it. Drag a series from the left pane into the grid to display it. Drop it between two views to insert a row or column.
- Open the gear menu to change scroll bars, reference lines and interpolation. Press <kbd>F</kbd> to toggle trilinear filtering.

## Marking a Finding

Select a series under "Series / Labels". Open the arrow next to "Add" and choose a label type. Clicking "Add" again uses the last type you chose.

| To mark                                             | Choose                                 |
| --------------------------------------------------- | -------------------------------------- |
| A location or a length                              | Point or Ruler                         |
| A region on one plane                               | Rectangle or Ellipse                   |
| A box or an approximately round 3D region           | Cuboid or Ellipsoid                    |
| The outline of an irregular structure across slices | [Voxel](/docs/users/case-voxel-labels) |

On a 2D series, you can use Point, Ruler, Rectangle and Ellipse. The other tools require a 3D volume.

To mark a branch point in a 3D series, choose Ellipsoid and drag the shape over the branch. Adjust its size in the other views. Hold <kbd>Shift</kbd> while resizing to keep its proportions, or <kbd>Ctrl</kbd> to keep its center fixed. These keys reverse the corresponding defaults in [](/docs/users/user-preference).

- Use "Rename" to give the label a name. "Reveal in Viewer" centers the views on the selected label.
- Click the color control above the list to change color or opacity. Click the color swatch beside a label to hide or show it. The eye button toggles all labels.
- To annotate another series in the same case, click "Add series" and select it.

### Attributes and Tags

A **label attribute** describes one finding, such as the side of the chest. A **case attribute** describes the case as a whole, such as scan quality. The project determines which fields appear. Fill in all required fields before saving.

To change the case's review status, edit **Tags** in Case Info. [Tag changes](/docs/users/case-search#updating-tags) take effect immediately, independently of the revision.

## Saving a Revision

Click "Save" or press <kbd>Ctrl</kbd> + <kbd>S</kbd>. Enter a short revision message and click "OK". The menu below the message offers previous messages and your [saved templates](/docs/users/user-preference).

![Save dialog with the revision message “Marked the first vessel branch”.](./saving.png)

Use the **Revision** selector to open an earlier revision. You can edit it and save the result as another revision. Earlier revisions remain available.

- **Undo** (<kbd>Ctrl</kbd> + <kbd>Z</kbd>) and **Redo** (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>Z</kbd>) step through recent edits.
- **Revert** in the menu next to Save discards unsaved edits and reloads the selected revision.

## Three-points-to-section

To view three landmarks in one oblique plane, place three Point labels away from one another and off a straight line. Name them `Plane[1]`, `Plane[2]` and `Plane[3]`. Select one of them and choose "Three points to section" from the "…" menu above the labels. Repeat after moving a point to update the section.

## Exporting Data

With the global **Download Volume as Raw File** privilege, you can export a saved revision. Save your work first if you want the download to include your latest edits.

1. Open the menu next to Save and choose "Export as MHD".
1. Choose the revision and volume. For voxel labels, choose "Isolated" for a separate raw file per label or "Combined" for one label volume per series.
1. Select the line endings and compression format, then click "Start download".

The archive contains image volumes and voxel masks as pairs of `.mhd` headers and `.raw` files. The `data.json` file describes the revision, including label geometry and attributes.
