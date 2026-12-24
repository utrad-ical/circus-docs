---
title: User Privilege System
---

In CIRCUS, you give permissions to **groups**. Each user receives the combined permissions of all their groups.

A new installation has two predefined groups, `admin` and `user`. The initial predefined account, `circus`, belongs to `admin`.

<figure>

![Alex belongs to Study A readers. The group grants access to the study-a domain and Read for both Lung Nodule Study and Lung Nodule Detector.](./group-permissions.svg)

<figcaption>

**One study at one hospital.** All readers need access to the same images,
cases and CAD results. A single group can grant all three permissions.

</figcaption>

</figure>

<figure>

![Sam and Mia both belong to Study readers. Sam also belongs to North Hospital staff and can open North Hospital cases. Mia belongs to South Hospital staff and can open South Hospital cases.](./multicenter-permissions.svg)

<figcaption>

**A study across two hospitals.** Each hospital already has a group for access
to its own images. A shared group grants the study's readers access to the
project. Both hospitals use the same project, but each reader can open only
cases from their own hospital.

</figcaption>

</figure>

## Access to Images, Cases and Jobs

Each series belongs to one [domain](/docs/admin/importing-dicom#setting-up-domains). A case or CAD job can use series from several domains.

| To access                    | Domain access                                             | Additional permission        |
| ---------------------------- | --------------------------------------------------------- | ---------------------------- |
| A series                     | Its domain                                                | None                         |
| <DB /> A case                | All domains used by the case, including earlier revisions | Read for the project         |
| <CS /> A job and its results | All domains of the input series                           | Read for the plug-in version |

<figure>

![Access to study-a plus Read for Lung Nodule Study lets a user open the case. Access to study-a plus Read for Lung Nodule Detector v1.0.0 lets the user view the CAD job and its results.](./series-domain-access.svg)

<figcaption>

**One series, two permissions.** The case and the CAD job use the same images
in `study-a`. Both require access to that domain. You can grant Read for the
project, the plug-in version or both.

</figcaption>

</figure>

## Global Privileges

Set these in "Administration" → "Groups", along with the group's accessible domains.

| Global privilege            | What it allows                                                         |
| --------------------------- | ---------------------------------------------------------------------- |
| Manage Server               | Manage users, groups, projects, CAD plug-ins and server settings.      |
| View Personal Info          | View and search by patient information, subject to the settings below. |
| Download Volume as Raw File | Export image volumes, for example as MHD files.                        |
| Issue Onetime URL           | Issue a one-time login URL for a user.                                 |

"Create Project" and "Delete Project" currently have no effect. Creating a project requires Manage Server. CIRCUS has no project deletion command.

## Project Permissions

Set permissions for each project in "Administration" → "Permissions".

| Permission         | What it allows                                    |
| ------------------ | ------------------------------------------------- |
| Read               | Open cases and view their revisions.              |
| Write              | Create cases, save revisions and edit tags.       |
| Moderate           | Delete cases.                                     |
| View Personal Info | Show patient information in this project's cases. |

"Add Series" currently has no separate effect. Users with Write can add series from domains they can access.

## CAD Plug-in Permissions

The same screen lets you set permissions for each version of a CAD plug-in.

| Permission          | What it allows                                                            |
| ------------------- | ------------------------------------------------------------------------- |
| Read                | View jobs, results, logs and feedback.                                    |
| Execute             | Submit jobs and cancel your own jobs.                                     |
| Manage Jobs         | Change queue priorities, cancel other users' jobs and invalidate results. |
| Personal Feedback   | Submit an individual assessment.                                          |
| Consensual Feedback | Submit a consensus assessment.                                            |
| Manage Feedback     | Delete feedback entries.                                                  |
| View Personal Info  | Show patient information in this plug-in's jobs.                          |

## Patient Information

To display patient names and IDs, users need the global "View Personal Info" privilege and must turn on "Show personal info" in [](/docs/users/user-preference). Cases and CAD jobs also require "View Personal Info" for the project or plug-in.

These settings cannot hide text embedded in the image pixels.

For a step-by-step example, see [](/docs/admin/user-settings).
