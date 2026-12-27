---
title: Plug-in Job Search
---

Open the job search from the "CAD" menu. You need **Read** for the plug-in version and access to all domains of the input series.

## Finding Results to Review

Use "Add filter" to select a plug-in or filter by status. For example, set **Status** to `finished` to find completed jobs. Click a row to [review the result](/docs/users/cad-result-display).

<figure>

![Three finished Branch Finder jobs with different feedback counts.](./jobs.png)

<figcaption>

Read the **FB** column from top to bottom. The first job has no feedback. The second has one personal assessment. The third has two personal assessments and a consensus assessment, marked with a crown.

</figcaption>

</figure>

## Checking Progress

Open a waiting or running job to see its current stage. Once execution starts, the job log updates automatically. Scroll up to read earlier messages and scroll back to the bottom to follow new output.

![Job details showing the local runner, the current step Running CAD and the job log.](./job-log.png)

| Status        | Meaning                                                                                           |
| ------------- | ------------------------------------------------------------------------------------------------- |
| `in_queue`    | Waiting to start. Open the [queue](/docs/users/managing-jobs#following-the-job-queue) to see why. |
| `processing`  | CIRCUS is preparing inputs, running CAD or collecting the output.                                 |
| `finished`    | The result is available.                                                                          |
| `failed`      | The job failed. Open it to check the error and log.                                               |
| `cancelled`   | The job was cancelled.                                                                            |
| `invalidated` | A reviewer marked the result as invalid.                                                          |

If a completed job used the wrong images, for example, open its "…" menu and choose "Invalidate". This requires **Manage Jobs**. The result remains available for inspection.
