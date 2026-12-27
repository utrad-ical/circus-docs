---
title: Working with CIRCUS
---

CIRCUS is an open-source, web-based platform for developing and evaluating computer-aided detection and diagnosis (CAD) software. It provides two applications that share a repository of DICOM images.

- **CIRCUS DB** lets researchers build datasets of medical images with annotations and structured clinical data.
- **CIRCUS CS** runs image analysis algorithms as plug-ins and collects readers' assessments of the results.

For example, on the same chest CT series, a reader can mark vessel branch points in CIRCUS DB and evaluate the branch points detected by an algorithm in CIRCUS CS.

![A chest CT series branches into two workflows. In CIRCUS DB a reader draws a label and saves a case revision. In CIRCUS CS a plug-in detects candidates and a reader records feedback.](./workflows.svg)

The screenshots use a cropped lung CT. The study, labels and CAD results are examples created for this guide.

## How CIRCUS Organizes Images

CIRCUS groups DICOM images into **series**. One CT examination (a study) might include a localizer, a thin-slice reconstruction and a second reconstruction with thicker slices. Each has its own Series Instance UID.

Both applications use **CIRCUS RS**, the image server and browser-based viewer. For a 3D volume, the viewer can reconstruct slices in different planes from the same image data.

After [logging in](/docs/users/login), [find a series](/docs/users/series-search) or [import DICOM files](/docs/users/series-import) from your computer.

## How Cases and Jobs Use a Series

<DB /> **Cases.** [Create a case](/docs/users/new-case) in a project and select one or more series. Use **labels** to mark points, draw shapes or paint 3D regions. The project defines the attributes you can record for each case and label. Each save creates a **revision**. You can [export the images and annotations](/docs/users/case-detail#exporting-data) for use in training or testing an algorithm.

<CS /> **Jobs.** [Submit a job](/docs/users/managing-jobs) by selecting the input series and a plug-in version. CIRCUS prepares the image volumes and runs the plug-in in a Docker container. Readers can [review the results](/docs/users/cad-result-display) and record **feedback** individually or by consensus.

Multiple cases and jobs can refer to the same series. You can run a CAD job without creating a case.

## What You Can See

Each series belongs to a **domain**. Your groups determine which domains, projects and plug-ins you can use. For example, you may be able to view a CT series and the annotations in a study but have no access to the CAD results for that series.

See [](/docs/admin/privileges) for the full list of permissions.
