---
title: Managing Projects
---

In CIRCUS DB, each case belongs to one **project**. A project determines who can work on its cases, which window presets are available and what information users can record about each case and label.

## Creating and Modifying Projects

As an administrator, select "Projects" from the "Administration" menu.

![The Projects screen with Permissions next to Lung Nodule Study and Create new below the list.](./create-new-project.webp)

1. Click "Create new".
1. Enter a project name and description. Choose an icon and its colors to help users identify the project.
1. Set the [options](#configurable-options) you need and click "Save".
1. Click "Permissions" next to the new project. Select **Moderate** for groups that will [create cases](/docs/users/new-case) and **Edit** for those that will only annotate existing cases. Click "Save". Members also need Read for the domains of the images they use.

The number next to "Permissions" shows how many groups have permissions for the project. For details, see [](/docs/admin/privileges).

To change a project's settings, click its row in the list. Edit the settings below the list and click "Save".

## Configurable Options

### Window Presets and Priority

Under "Window Presets", click "Add" and enter a name, window level (L) and window width (W). Users can switch between these presets while viewing a case.

![Lung and Mediastinum window presets with preset,dicom,auto selected for Window Priority.](./project-window-presets.webp)

"Window Priority" determines the initial window for each series. CIRCUS tries the sources in the order shown and uses the first one available.

- `dicom` uses the Window Center and Window Width in the DICOM images.
- `preset` uses the first preset in the project.
- `auto` estimates a window from the pixel values.

The default for a new project is `dicom,preset,auto`. In the example above, `preset,dicom,auto` makes the Lung preset the initial window even when the images specify a different window.

### Tags

Click "Add" to define a tag and choose its color. Users can apply several tags to the same case.

![Project settings with Teaching and Follow-up tags, four revision statuses and a selection of allowed label types.](./project-tags.webp)

<Tip>

**[Tags and revision statuses](/docs/users/new-case#tags-revision-status-and-attributes) are separate concepts.** Use tags such as <Tag>Teaching</Tag> and <Tag>Follow-up</Tag> to classify cases. Enable Revision Status to track progress from <RevisionStatus>Draft</RevisionStatus> through <RevisionStatus>Review</RevisionStatus> to <RevisionStatus>Approved</RevisionStatus>. Each revision keeps its own status.

</Tip>

### Revision Status

Turn on "Revision Status" to let readers record the state of their work when they [save a revision](/docs/users/case-detail#saving-a-revision). This setting is off by default.

**Draft** and **Approved** are required. Choose any additional statuses, such as **Review** or **Returned**. New revisions default to Draft. Approving a revision does not lock the case.

### Allowed Label Types

By default, users can create any [label type](/docs/users/case-detail#marking-a-finding). To collect only voxel masks, for example, leave just **Voxel** checked.

Changing these settings leaves earlier revisions intact. To save a new revision, users must remove or replace any labels of a type the project no longer allows.

### Case and Label Attributes

Use "Case Attribute Schema" for information that applies to the whole case and "Label Attribute Schema" for information that users enter separately for each label.

For example, in a lung nodule study, users can rate the quality of the scan once per case and record which lung each nodule is in.

![Case attributes for scan quality and notes, and label attributes for side and calcification.](./attribute-schema.webp)

Click "Add attribute", enter a key and choose a type. Each key must be unique within its schema.

- **Text** accepts free text.
- **Number** accepts numbers including decimals. **Integer** accepts only whole numbers.
- **Checkbox** records a yes or no answer.
- **Select** lets users choose one value from a list. Click "Add options" to enter the choices. To edit them later, click the list of choices.

Check "Required" to make an attribute mandatory when saving a revision. A required label attribute applies to every label, including those already in the case.
