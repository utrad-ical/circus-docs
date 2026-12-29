---
title: CAD Plug-in Settings
---

When you register a CAD plug-in, CIRCUS imports its name, version and description from `/plugin.json` in the Docker image on a job runner. The plug-in can also supply an icon, input conditions and instructions for displaying results.

## Registering a Plug-in

First, make the image available on at least one local or remote runner as described in [](/docs/admin/job-runners).

1. Select "CAD Plug-ins" from the "Administration" menu.
1. Expand "Available to register" below the list of registered plug-ins. Check the name and version, then click "Register".

![The registered Brain MR Segmentation plug-in and the Register button for Lung Nodule Detector.](./register-cad-plugin.webp)

The API retrieves the plug-in definition and any custom displays from a runner and saves them on the CIRCUS server. The plug-in now appears in the upper list.

The **Plug-in ID** is the Docker image ID without the `sha256:` prefix. The list shows the first 12 characters. Click the copy button for the full ID. If several runners have the same image, it appears only once. CIRCUS uses the full ID to select a runner for each job.

Click the runner count to see which runners have this image and where the plug-in is enabled. A warning icon means no runner is ready to run it. The count includes disabled entries and the last known configuration of unreachable runners.

![Lung Nodule Detector is enabled on the local runner. The lab runner is unavailable and last reported the plug-in as disabled.](./plugin-runners.webp)

## Granting Access

Click "Permissions" next to the registered plug-in. Select "Read" for groups that need to view results. For groups that will also [submit jobs](/docs/users/managing-jobs#creating-a-new-job), select "Execute" as well. Click "Save". Users also need Read for every input domain.

When registering a new version, you can use "Copy from" to copy permissions from the previous version. This replaces the permissions for **all groups** on the new version. Review the changes before saving.

## Editing a Plug-in

Click a plug-in's row to edit its settings, then click "Save". These settings apply wherever CIRCUS runs the plug-in. Each runner has its own timeout and GPU settings in `runner.yaml`.

![Lung Nodule Detector accepts one CT series and uses the LesionCandidates display.](./cad-plugin-settings.webp)

### Name, Version and Icon

You can change the name, version and icon shown in CIRCUS. Each name and version combination must be unique. Changing the name or version leaves the Plug-in ID unchanged. To install a new build, use a new version and register its image separately.

### Inputs

Set "Minimum series" and "Maximum series" to specify how many series a job accepts. In the example above, both are 1 and the filter is `modality:CT`, so the plug-in accepts exactly one CT series.

- **All series** applies the same filter to every input.
- **By input order** lets you set a separate filter for each position. For example, a plug-in may require a T1-weighted MR series first and a T2-weighted series second. Use "Add position" to define the second filter.

Click "Add filter" to set a condition. "Images in series" counts all images in a series. "Images in selected range" counts only the images that the job will use. These conditions apply to new jobs, including jobs submitted by [](/docs/admin/auto-run).

### Display Strategy

The display strategy specifies how CIRCUS presents results and collects feedback. Most plug-ins supply their own JSON settings. See [](/docs/dev/cs/result-display) if you want to customize them.

For plug-ins with custom displays, click the circular arrows ("Refresh displays") next to the copy button to retrieve the display files from a runner with the original image. Reload any open result pages afterwards.

## Disabling a Plug-in on a Runner

In "Administration" → "Job Runners", click "Disable" next to a plug-in to stop assigning new jobs to that runner. Running jobs continue. To use the runner again, expand "Disabled" and click "Enable".

If you disable the last runner for a plug-in, CIRCUS asks for confirmation. Users can still submit jobs, but the jobs wait in the queue until you enable a runner.
