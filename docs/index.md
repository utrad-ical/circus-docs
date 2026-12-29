---
title: Welcome to CIRCUS Docs
sidebar_label: Welcome
---

**CIRCUS** (Clinical Infrastructure for Radiologic Computation of United Solutions) is an open-source platform for developing and evaluating computer-aided detection and diagnosis (CAD) software. Researchers use CIRCUS DB to annotate DICOM images and CIRCUS CS to run CAD algorithms and review their results. Both applications share the same images and use CIRCUS RS to display them in the browser.

<Warning title="CIRCUS 2.0 (alpha)">

This guide covers the development version of CIRCUS 2.0. Some features may be newer than the latest alpha release. For upgrades, see [](/docs/admin/migration-v2).

</Warning>

## About This Documentation

[User Guide](/docs/users/data-structure)
: Find and import images, annotate cases, run CAD jobs and review results.

[Administrator Guide](/docs/admin/installation)
: Install CIRCUS, configure image imports and job runners, and manage users and permissions.

[Developer Guide](/docs/dev)
: Use the CIRCUS API from your own programs or build a CAD plug-in.

## Publications

CIRCUS was developed at the [Image Computing and Analysis Laboratory (ICAL)](https://radiology.m.u-tokyo.ac.jp/ical/) in the Department of Radiology at the University of Tokyo Hospital. The lab develops CAD algorithms and evaluates their performance in clinical practice.

If you publish or present research that uses CIRCUS, please mention CIRCUS and cite the following paper.

<figure data-citation>

Nomura Y, Miki S, Hayashi N, Hanaoka S, Sato I, Yoshikawa T, Masutani Y, Abe O. **[Novel platform for development, training, and validation of computer-assisted detection/diagnosis software](https://doi.org/10.1007/s11548-020-02132-z)**. _International Journal of Computer Assisted Radiology and Surgery_. 2020;15(4):661–672.

</figure>

## License

CIRCUS is released under the MIT License. Individual CAD plug-ins may have different licenses, including commercial licenses.

## Contributing

We welcome issues and pull requests on GitHub for both [CIRCUS](https://github.com/utrad-ical/circus) and [the documentation](https://github.com/utrad-ical/circus-docs).
