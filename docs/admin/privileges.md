---
title: User Privilege System
---

In CIRCUS, you give permissions to **groups**. Each user receives the combined permissions of all their groups.

A new installation has two predefined groups, `admin` and `user`. The initial account, `circus`, belongs to `admin`.

<figure>

![Alex belongs to Study A readers. The group grants Read for the study-a domain, Lung Nodule Study and Lung Nodule Detector.](./group-permissions.svg)

<figcaption>

**One study at one hospital.** All readers need access to the same images,
cases and CAD results. A single group can grant all three permissions.

</figcaption>

</figure>

<figure>

![Sam and Mia both belong to Study readers. Sam also belongs to North Hospital staff and can open North Hospital cases. Mia belongs to South Hospital staff and can open South Hospital cases.](./multicenter-permissions.svg)

<figcaption>

**A study across two hospitals.** Each hospital has a group with Read
for its own domain. A shared group grants the study's readers access to the
project. Both hospitals use the same project, but each reader can open only
cases from their own hospital.

</figcaption>

</figure>

## Access to Images, Cases and Jobs

Each series belongs to one [domain](/docs/admin/importing-dicom#setting-up-domains). To open a case or CAD job, a user needs Read for the images and for the project or plug-in. Different groups can grant these permissions.

| To access                    | Read for these domains                                    | Also requires                |
| ---------------------------- | --------------------------------------------------------- | ---------------------------- |
| A series                     | Its domain                                                | None                         |
| <DB /> A case                | All domains used by the case, including earlier revisions | Read for the project         |
| <CS /> A job and its results | All domains of the input series                           | Read for the plug-in version |

<figure>

![Read for the study-a domain plus Read for Lung Nodule Study lets a user open the case. Read for the same domain plus Read for Lung Nodule Detector v1.0.0 lets the user view the CAD job and its results.](./series-domain-access.svg)

<figcaption>

**Two permissions for each task.** The case and the CAD job use the same images
in `study-a`. Both require Read for that domain. You can grant Read for the
project, the plug-in version or both.

</figcaption>

</figure>

## Domain Permissions

In "Administration" → "Permissions", select "By Domain" to choose what each group can do with the images in a domain.

| Permission      | What it allows                                                   |
| --------------- | ---------------------------------------------------------------- |
| Read            | Find and view series. Use them as inputs for cases and CAD jobs. |
| Write           | Import new series and add images to existing series.             |
| Download Volume | Export series as CAD input volumes and cases as MHD files.       |
| Delete          | Delete series that no case or job uses.                          |

![Write and Download Volume each require Read. Delete also requires Write.](./domain-permissions.svg)

For example, a reader can annotate images with **Read** for the domain and **Edit** for the project. Running CAD requires **Read** for the domain and **Execute** for the plug-in. Neither task requires permission to import or download images.

## Global Privileges

Set these in "Administration" → "Groups". The first three are administrative privileges, shown in red.

| Global privilege   | What it allows                                                                                                                            |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Manage Server      | Manage users, groups, permissions, projects, CAD plug-ins and server settings. Move series between domains.                               |
| Manage Users       | [Manage accounts and group membership](/docs/admin/user-settings#delegating-user-management) for users without administrative privileges. |
| Issue Onetime URL  | Issue a one-time login URL for an enabled account.                                                                                        |
| View Personal Info | View and search by patient information, subject to the settings below.                                                                    |
| Issue Access Token | Create [permanent access tokens](/docs/users/access-token) for your own account.                                                          |
| Publish My List    | Make a [list you own](/docs/users/search-preset#sharing-a-list) public to signed-in users with the link.                                  |

New groups start with Issue Access Token and Publish My List selected. Manage Server does not grant access to images, cases or jobs by itself.

## Project Permissions

Set permissions for each project in "Administration" → "Permissions".

| Permission         | What it allows                                                                  |
| ------------------ | ------------------------------------------------------------------------------- |
| Read               | Open cases and view their revisions.                                            |
| Edit               | Edit labels and attributes, save revisions and change tags.                     |
| Moderate           | Create and delete cases. Add, remove or reorder series and change image ranges. |
| View Personal Info | Show patient information in this project's cases.                               |

Selecting **Moderate** also selects **Edit** and **Read**. Give readers **Edit** if they will annotate cases that someone else creates.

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
