---
title: Preferences
---

Select "Tool" → "Preference". CIRCUS saves each change automatically. A check mark appears briefly beside a setting when it has been saved. If saving fails, CIRCUS displays an error and restores the previous value.

![Appearance settings with the White theme and Show personal info turned off.](./prefs.png)

## Patient Information

Turn on "Show personal info" to display patient names and IDs. You need the global **View Personal Info** privilege. Cases and CAD jobs also require **View Personal Info** for the project or plug-in version.

Turning this setting off hides patient fields in the interface. It cannot hide text embedded in the images.

## Search Presets

Under "Search Presets", you can rename or delete your [saved searches](/docs/users/search-preset#search-presets) for series, cases and jobs.

## Viewer and Label Settings

![Viewer preferences, including scroll bars, label colors, window propagation and revision message templates.](./viewer-settings.png)

- **Reference lines** and **Interpolation mode** control how the [Case Editor](/docs/users/case-detail) displays sections. Under **Scroll bars**, set the visibility, size and position of scroll bars in both the editor and Series Detail.
- **Window propagation scope** applies window changes to all views, views of the same series or just the current view.
- **Initial alpha for new labels** sets opacity. **Label colors** changes the palette. **2D shapes visibility** controls how far from a label's plane you can still see its outline.
- **Maintain aspect ratio** keeps a shape's proportions as you resize it. **Lock center of gravity** keeps its center fixed.
- Use **Revision message templates** to reuse messages such as "Initial annotation" when saving a revision.
