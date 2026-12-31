---
title: Running CAD
---

A **CAD plug-in** is a program that analyzes images. Each time you run a plug-in on one or more series, CIRCUS creates a **job**. In this guide, we use a sample plug-in called Branch Finder to illustrate how to review potential vessel branch points.

## Creating a New Job

1. Find a series in [](/docs/users/series-search) and choose "New Job" from its "…" menu, or click "New Job" on Series Detail.
1. Choose a plug-in and check **Input requirements**. If the plug-in needs more than one series, click "Add Series". Check the [order and image range of each input](/docs/users/selecting-series).
1. Choose a priority. "Normal" is the default.
1. Click "Register Job". Click "View job" in the confirmation message to check progress.

<figure>

![New Job with Branch Finder selected and the CT input marked as a match.](./new-job.webp)

<figcaption>

This plug-in accepts one CT series. All 96 images are selected. A plug-in that takes several series can have a different requirement for each input.

</figcaption>

</figure>

To save a copy of the inputs, click "Download volume". You can run CAD even if you do not have permission to download the images.

If CIRCUS finds a similar job, it asks whether to register another one. You can check existing results under "Related Jobs" on Series Detail.

## Following the Job Queue

Select "CAD" → "Show Job Queue". A **runner** is a service that runs CAD plug-ins. The queue shows which runner is processing each job and why other jobs are waiting.

![The local runner is running Branch Finder. Another job is waiting for a runner slot.](./queue.webp)

When a runner has room, CIRCUS selects a job it can run. Higher priority goes first. Jobs with the same priority run in registration order when both are ready. A high-priority job does not interrupt a running job.

You can close the browser while a job runs. If your site uses Auto Run, jobs may also appear automatically when images arrive. Find both kinds of jobs in [](/docs/users/plugin-job-search).

## Changing or Cancelling a Job

Click "Cancel" and check the prompt before choosing "Cancel job".

- **Queued job** — Removes the job from the queue. If processing starts while the prompt is open, the job continues. Click "Cancel" again if you want to stop it.
- **Running job** — Requests a stop during input preparation, transfer or CAD execution. Progress will be lost.

Once CIRCUS starts collecting results, cancellation is unavailable. With the appropriate permissions, you can also cancel someone else's job and change a waiting job's priority.
