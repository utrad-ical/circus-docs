---
title: Case Editor
---

Open a case from [](/docs/users/case-search) to review the images and annotations. If the toolbar shows **Read only**, you can still change views, show or hide labels and inspect earlier revisions.

![Case Editor with a yellow ellipsoid around a vessel branch in four views.](./editor.webp)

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

The project determines which label types are available. On a 2D series, only Point, Ruler, Rectangle and Ellipse are supported.

To mark a branch point in a 3D series, choose Ellipsoid and drag the shape over the branch. Adjust its size in the other views. Hold <kbd>Shift</kbd> while resizing to keep its proportions, or <kbd>Ctrl</kbd> to keep its center fixed. These keys reverse the corresponding defaults in [](/docs/users/user-preference).

- Use "Rename" to give the label a name. "Reveal in Viewer" centers the views on the selected label.
- Click the color control above the list to change color or opacity. Click the color swatch beside a label to hide or show it. The eye button toggles all labels.
- If you have permission, click "Add series" to [change the series or image ranges](/docs/users/selecting-series).

### Attributes and Tags

Use **Case Attributes** to record details such as scan quality. Select a label to record details about a finding, such as which lung it is in. Both sets of attributes are saved with the revision.

In **Case Info**, click the gear icon <Icon icon="circus-icon-tool" /> next to **Tags**. Check or uncheck the tags, then click outside the menu. CIRCUS saves the changes when the menu closes, without creating a revision.

To [update tags on several cases](/docs/users/case-search#updating-tags-in-bulk), use Case Search.

## Saving a Revision

Fill in all required attributes, then click "Save" or press <kbd>Ctrl</kbd> + <kbd>S</kbd>.

- **Status** appears if the project uses revision statuses. Each save starts with <RevisionStatus>Draft</RevisionStatus> selected. For example, choose <RevisionStatus>Review</RevisionStatus> to ask for a second reading. The next reader can save an <RevisionStatus>Approved</RevisionStatus> revision even if the annotations need no changes.
- **Message** is optional. Use the menu on the right to reuse a [saved template](/docs/users/user-preference) or a previous message from this case.

![Save Revision with Approved selected and the message “Checked the vessel branch”.](./saving.webp)

Click "Save" or press <kbd>Enter</kbd>. The **Revision** selector lists the history, starting with **#0** when the case was created. You can open an earlier revision, edit it and save the result as a new revision.

- **Undo** (<kbd>Ctrl</kbd> + <kbd>Z</kbd>) and **Redo** (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>Z</kbd>) step through recent edits.
- **Revert** in the menu next to Save discards unsaved edits and reloads the selected revision.

## Three-points-to-section

To view three landmarks in one oblique plane, place three Point labels away from one another and off a straight line. Name them `Plane[1]`, `Plane[2]` and `Plane[3]`. Select one of them and choose "Three points to section" from the "…" menu above the labels. Repeat after moving a point to update the section.

## Exporting Data

CIRCUS exports a saved revision. Save your work first to include your latest edits.

1. Open the toolbar menu and choose "Export as MHD".
1. Choose the revision and volume. For voxel labels, choose "Isolated" for a separate raw file per label or "Combined" for one label volume per series.
1. Select the line endings and compression format, then click "Start download".

The archive contains image volumes and voxel masks as pairs of `.mhd` headers and `.raw` files. The `data.json` file describes the revision, including label geometry and attributes.
