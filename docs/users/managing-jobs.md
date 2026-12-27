---
title: Running CAD
---

A **CAD plug-in** is a program that analyzes images. Each time you run a plug-in on one or more series, CIRCUS creates a **job**. In this guide, we use a sample plug-in called Branch Finder to illustrate how to review potential vessel branch points.

To submit a job, you need **Read** and **Execute** for the plug-in version and access to every input series' domain.

## Creating a New Job

1. Find a series in [](/docs/users/series-search) and choose "New Job" from its "…" menu, or click "New Job" on Series Detail.
1. Choose a plug-in and check **Input requirements**. If the plug-in needs additional series, click "Add Series". Check each series in order and adjust its [image range](/docs/users/series-search#choosing-an-image-range) if needed.
1. Choose a priority. "Normal" is the default.
1. Click "Register Job". Click "View job" in the confirmation message to check progress.

<figure>

![New Job with Branch Finder selected and the CT input marked as a match.](./new-job.png)

<figcaption>

This plug-in accepts one CT series. All 96 images are selected. A plug-in that takes several series can have a different requirement for each input.

</figcaption>

</figure>

To download the input volumes, use "Download volume". This requires the global "Download Volume as Raw File" privilege.

If CIRCUS finds a similar job, it asks whether to register another one. You can check existing results under "Related Jobs" on Series Detail.

## Following the Job Queue

Select "CAD" → "Show Job Queue". A **runner** is a service that runs CAD plug-ins. The queue shows which runner is processing each job and why other jobs are waiting.

![The local runner is running Branch Finder. Another job is waiting for a runner slot.](./queue.png)

When a runner has room, CIRCUS selects a job it can run. Higher priority goes first. Jobs with the same priority run in registration order when both are ready. A high-priority job does not interrupt a running job.

You can close the browser while a job runs. If your site uses Auto Run, jobs may also appear automatically when images arrive. Find both kinds of jobs in [](/docs/users/plugin-job-search).

## Changing or Cancelling a Job

- With **Execute**, you can cancel your own job while it is waiting, preparing or sending input, or running CAD. Click "Cancel" and confirm.
- With **Manage Jobs**, you can also cancel someone else's job and change a waiting job's priority in the queue.

After CAD finishes and CIRCUS starts collecting the results, cancellation is no longer available.
