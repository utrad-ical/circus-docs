---
title: Reviewing CAD Results
---

Open a finished job in [](/docs/users/plugin-job-search). Each plug-in determines what you see and what feedback you can give. A detection plug-in might show candidate locations, while a segmentation plug-in might overlay a region on the images.

## Reviewing Candidates

In this example, a fictional plug-in called Branch Finder shows two possible vessel branch points on a chest CT. Each panel shows the location of a candidate and the confidence reported by the plug-in. Scroll through neighboring slices to inspect the finding. Click "Center" to return to the candidate.

![Branch Finder in Personal Mode. The first candidate is marked Accept and the second Uncertain.](./feedback.webp)

## Personal Feedback

In **Personal Mode**, record your own assessment.

1. Choose a response for each candidate. In this example, the choices are "Accept", "Reject" and "Uncertain".
1. Complete any other fields the plug-in requests. For example, it may ask you to mark findings that CAD missed. For "Input Locations", choose "Yes" to mark them or "No" if there are none.
1. Check your answers and click "Register personal feedback". Each reader can submit one personal assessment per job.

## Consensual Feedback

After submitting your personal feedback, switch to **Consensual Mode** to review the readers' assessments together.

![Individual assessments from two readers lead to a single consensus assessment for the job.](./feedback-flow.svg)

The number beside each choice shows how many readers selected it. If all readers agree, CIRCUS preselects their choice. Review all answers, resolve any differences and click "Register consensual feedback".

<Note>

Wait until all readers have submitted their assessments. Registering consensual feedback closes the job to further personal feedback.

</Note>

## Inspecting a Job

Open the menu at the upper right and select "Investigate" to see the inputs, raw results, files, log and feedback.

To remove an assessment, choose "Delete feedback" if available. After consensus, you must delete the consensual assessment before removing an individual one. Deletion is permanent.
