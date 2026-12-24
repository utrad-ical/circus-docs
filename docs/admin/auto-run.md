---
title: Auto Run
---

**Auto Run** registers CAD jobs automatically as images arrive. For example, you can run a lung nodule detector on each new chest CT series. The jobs appear in the same queue as manually submitted jobs.

Register the [CAD plug-in](/docs/admin/cad-plugin-settings) first. Then select "Auto Run" from the "Administration" menu. Automatic registration is off by default.

## When to Register Jobs

The settings at the top of the page apply to all rules. Leave automatic registration off while you create and preview your first rule.

![Auto Run with automatic registration off and the default time limits.](./auto-run-settings.png)

- **Transfer wait** gives the sender time to finish transferring the images. By default, CIRCUS waits 5 minutes after the last image arrives.
- **Registration deadline** limits how long a series remains eligible. The default is 120 minutes from the last image received for the target series, including the transfer wait.
- **Maximum scan age** excludes older scans, for example when importing an archive. By default, the target series must have been acquired within the last 24 hours at the time of registration. Leave this field blank to include older scans and scans with unknown acquisition times.

For example, if the last image arrives at 10:00, the default registration window runs from 10:05 to 12:00. If you change these settings, click "Save" in the top panel.

## Creating a Rule

1. Under "Rules", click "Create new". Enter a rule name and select a CAD plug-in.
1. Under "Target", click "Add filter" to choose the series to process. The series must also meet the conditions shown next to "Required by CAD".
1. Select a priority and click "Preview". This checks the current settings as if the rule and automatic registration were enabled. It does not create jobs.

![Preview of the Chest CT rule. Three of four matching series are eligible and one is still waiting for images.](./auto-run-rule.png)

Here the plug-in requires CT images. The rule narrows the selection to series with a body part of `CHEST` in the `default` domain. Four series match, but one is still within the transfer wait.

<Warning>

Without a domain filter, the rule applies to **all domains**, including domains added later. The preview counts matches across all targeted domains but lists examples only from your own domains. Enabling a rule also covers series already on the server that are still within the time limits.

</Warning>

To activate the rule, check "Enabled" and click "Save" at the bottom of the rule. Then check "Enable automatic job registration" at the top of the page and click "Save" there. The two settings are saved separately.

CIRCUS checks for eligible series about once a minute. Each rule registers one job per target series and plug-in. A manual job or a job from another rule does not prevent registration.

## Using Multiple Series

For a plug-in that accepts multiple inputs, click "Add series". The first series (Series #0) is the target. Each additional filter must select exactly one other series from the same study and domain. Each input must be distinct.

For example, suppose Series #0 selects T1-weighted images and Series #1 selects T2-weighted images. Two T1 series and one T2 series produce two jobs, both using the same T2 series. If there are two matching T2 series, CIRCUS cannot choose between them and leaves both jobs unregistered.

For these rules, the transfer wait applies to the whole study in that domain. The registration deadline still runs from the last image of the target series.

## Schedules and Retries

Use "Global schedule" to limit registration hours for all rules, or open "Advanced settings" in a rule to set its own schedule. If both schedules are enabled, both must allow registration. If neither is enabled, jobs can be registered at any time.

Times use the server time zone shown at the top of the page. For example, Monday 22:00 to 06:00 ends on Tuesday morning. The schedule controls when jobs enter the queue. Jobs already in the queue can start at any time.

Under "Advanced settings", set "Max retries" to 1 or 2 to retry failed jobs. The default is 0. A retry requires the same input series and image ranges, confirmation that the previous execution has stopped, and a match with the current rule and time limits.
