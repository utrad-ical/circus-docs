---
title: Writing Search Conditions
---

You can search series, cases and plug-in jobs by writing a short line of text, such as:

```
modality:CT age:40..60 patientName:JOHN*
```

This finds CT series of patients aged 40 to 60 whose name starts with "JOHN".

<Note>

For now, search conditions written this way are available in the command-line tool `circus-cli` (see [Using circus-cli](#using-circus-cli)). The search screens of the web interface will support them in a future version.

</Note>

## The Basics

A search condition is made of one or more **field:value** pairs. The field name comes first, then a colon (`:`), then the value, with no spaces in between.

```
modality:CT
```

When you write several pairs separated by spaces, the results must meet **all** of them.

```
modality:CT sex:F
```

This finds CT series of female patients.

Values must match exactly, including uppercase and lowercase letters: `modality:ct` does not find series whose modality is "CT". To find values that only partly match, see [Partial Matches](#partial-matches).

## Numbers and Dates

For numbers (such as `age`) and dates (such as `seriesDate`), you can also search by a range.

- `age:>60` — greater than 60
- `age:>=60` — 60 or greater
- `age:<20` — less than 20
- `age:<=20` — 20 or less
- `age:40..60` — from 40 to 60, including both 40 and 60
- `age:40..` — 40 or greater (same as `age:>=40`)
- `age:..60` — 60 or less (same as `age:<=60`)

Write dates as year-month-day, like `2026-01-31`. A date means the whole day:

- `seriesDate:2026-01-31` finds series taken at any time on January 31, 2026.
- `seriesDate:2026-01-01..2026-03-31` finds series taken from January 1 through the end of March 31.
- `seriesDate:>2026-01-31` finds series taken on February 1 or later.

You can also write dates relative to today:

- `today`
- `-7d` — 7 days ago
- `-2w` — 2 weeks ago
- `-3mo` — 3 months ago
- `-1y` — 1 year ago

For example, `createdAt:>=-7d` finds items registered in the last 7 days (counting from the start of the day 7 days ago), and `createdAt:today` finds items registered today.

<Note>

Days begin and end in the time zone of your computer.

</Note>

## Any of Several Values

To find items that match any of several values, separate the values with commas (no spaces):

```
modality:CT,MR
```

This finds series whose modality is CT or MR.

To find items that meet any of several conditions on different fields, write `OR` (in uppercase) between them:

```
modality:MR OR age:<10
```

This finds MR series, and also series of children under 10 of any modality.

`OR` is weaker than the spaces between conditions. `modality:CT sex:F OR modality:MR` means "(CT and female) or MR". To group conditions differently, use [parentheses](#grouping-with-parentheses).

You may also write `AND` (in uppercase) between conditions, but it has the same meaning as a space.

## Excluding Results

Put a minus sign (`-`) in front of a condition to exclude the items that meet it.

```
modality:CT -sex:O
```

This finds CT series, except those whose patient's sex is "O" (other).

Items that do not have the field at all are not excluded. For example, `-sex:M` also finds series without any record of the patient's sex.

## Grouping with Parentheses

Use parentheses to group conditions.

```
(modality:CT OR modality:MR) age:>=65
```

This finds CT or MR series of patients aged 65 or over. Without the parentheses, it would mean "CT series of any age, or MR series of patients aged 65 or over".

You can also exclude a whole group:

```
-(modality:CR sex:M)
```

## Partial Matches

Use an asterisk (`*`) to stand for any characters (including none):

- `patientName:JOHN*` — starts with "JOHN"
- `patientName:*SMITH` — ends with "SMITH"
- `patientName:*JO*` — contains "JO"
- `seriesDescription:CHEST*CONTRAST` — starts with "CHEST" and ends with "CONTRAST"

Without an asterisk, the whole value must match: `patientName:JOHN` does not find "JOHNSON".

The asterisk can only be used in text fields. It cannot be used with numbers, dates or the fields that have fixed choices (such as `sex` and `status`).

## Values with Spaces or Symbols

If a value contains spaces, enclose it in double quotes (`"`):

```
seriesDescription:"Chest CT"
tag:"needs review"
```

Quotes are also needed when the value contains any of the following: parentheses `( )`, a comma `,`, or two periods in a row `..`. Commas inside quotes are part of the value, so to find either of two values with spaces, quote each value separately:

```
tag:"needs review","on hold"
```

To search for the characters `*`, `"` or `\` themselves, put a backslash (`\`) in front of them. For example, `seriesDescription:"5\* contrast"` finds the description `5* contrast` exactly.

<Tip>

An asterisk is still a wildcard inside quotes. `patientName:"JOHN S*"` finds names starting with "JOHN S".

</Tip>

## Fields You Can Use

### Series

- `modality` — e.g. `CT`, `MR`
- `seriesUid`, `studyUid` — the Series/Study Instance UID
- `seriesDescription`
- `patientId`, `patientName`, `age`, `sex` (`F`, `M` or `O`)
- `seriesDate` — the date the series was taken
- `createdAt` — the date the series was imported to CIRCUS

### Cases

- `caseId`, `projectId`
- `tag` — finds cases that have the tag
- `patientId`, `patientName`, `age`, `sex`
- `createdAt`, `updatedAt`

### Plug-in Jobs

- `jobId`, `pluginId`
- `status` — one of `in_queue`, `processing`, `finished`, `cancelled`, `failed` and `invalidated`
- `patientId`, `patientName`, `age`, `sex`
- `seriesUid`, `studyUid`, `seriesDate`, `modality` — of the series processed by the job
- `createdAt`, `updatedAt`, `finishedAt`

<Note>

You need the permission to view personal information to use `patientId`, `patientName`, `age` and `sex`.

</Note>

## Using circus-cli

The command-line tool `circus-cli` has a `search` command for series, cases and plug-in jobs. Enclose the whole search condition in single quotes so that it is passed as one piece:

```bash
circus-cli series search 'modality:CT age:40..60'
circus-cli case search 'tag:"needs review",done -tag:excluded'
circus-cli job search 'status:failed createdAt:>=-2w'
```

The results are shown as a table. You can change how they are shown:

- `--sort createdAt` sorts the results by a field. Put a minus sign in front of the field to sort in reverse (`--sort -createdAt`, newest first).
- `--limit 50` shows up to 50 results at a time (up to 200), and `--page 2` shows the next set.
- `--ids` prints only the IDs, one per line. This is useful for passing the results to other commands.
- `--json` prints the full results in the JSON format.

## Common Mistakes

- **Spaces around the colon.** Write `age:40`, not `age: 40` or `age : 40`.
- **Spaces after commas.** Write `modality:CT,MR`, not `modality:CT, MR`.
- **Lowercase `or`.** Only the uppercase `OR` means "or". A lowercase `or` is treated as an error.
- **Words without a field name.** `JOHN` alone is not accepted. Write `patientName:JOHN`.
- **Uppercase and lowercase letters.** Values must match them exactly. Use the same letters as stored in the data (patient names in DICOM files are often in uppercase).
