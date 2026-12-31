---
title: CIRCUS CLI Reference
sidebar_label: CLI Reference
---

See [](/docs/users/circus-cli) for setup and examples. Add `--help` to any command to see its options. Angle brackets mark required values, square brackets mark optional arguments and `...` means you can supply several values.

## Common Options

### Searching

The `series search`, `case search` and `job search` commands accept the same options. Quote the [search condition](/docs/users/search-conditions) as one argument.

| Option           | Effect                                    |
| ---------------- | ----------------------------------------- |
| `--mylist <id>`  | Search within a [My List](#my-lists).     |
| `--sort <field>` | Use `--sort -createdAt` for newest first. |
| `--limit <n>`    | Set the page size (up to 200).            |
| `--page <n>`     | Select a page, starting at 1.             |
| `--all`          | Fetch every page. Omit `--page`.          |
| `--ids`          | Print one ID per line.                    |
| `--json`         | Print JSON instead of a table.            |

### Reading IDs from Files

Use `-f, --ids-from <file...>` in place of IDs on the command line. Supply one ID per line. Blank lines and lines starting with `#` are ignored.

This works with all three `export` commands, `case addrev`, `mylist add` and `mylist remove`. See [Exporting Cases from Search Results](/docs/users/circus-cli#exporting-cases-from-search-results).

### Exporting Data

By default, each `export` command creates a folder named after the series UID, case ID or job ID in the current directory. Existing folders and archives are never overwritten.

`-o, --outdir <dir>`
: Choose the parent directory.

`--tgz`, `--zip`
: Save one `.tar.gz` or `.zip` archive per item instead of extracting the files.

`--skip-on-error`
: Continue with the next item after a failure. The command exits with status 1 if any item failed.

### Deleting a Series or Case

Both `delete` commands take one ID. Review the summary before confirming. Deletion is permanent and requires the appropriate permissions.

`-y, --yes`
: Skip confirmation. Required for non-interactive use.

`--force`
: Allow deletion even if the item is in a My List. This removes the item from **all users' lists**. You still need to confirm unless you also supply `--yes`.

## Connection

<CliCommand>

### circus-cli auth login

[Save the API endpoint and a permanent access token](/docs/users/circus-cli#connecting-to-circus) on this computer.

</CliCommand>

<CliCommand>

### circus-cli auth status

Check the connection and list your permissions, project IDs and plug-in IDs.

</CliCommand>

<CliCommand>

### circus-cli auth logout

Remove the saved connection. To revoke the token itself, remove it under [Access Tokens](/docs/users/access-token).

</CliCommand>

## Series

<CliCommand args="[options] [condition]">

### circus-cli series search

Find DICOM series by [search condition](#searching), such as `'modality:CT seriesDescription:Chest*'`.

</CliCommand>

<CliCommand args="<series-uid> [--json]">

### circus-cli series show

Display series information, image numbers and DICOM parameters. Use `--json` or redirect the output for the full series record.

</CliCommand>

<CliCommand args="[options] <path...>">

### circus-cli series import

[Upload DICOM files](/docs/users/series-import) from files, folders (including subfolders), ZIP or `.tar.gz` archives. Specify the destination with `-d, --domain <domain>`. If omitted, the CLI selects the only available destination or asks you to choose one.

```bash
circus-cli series import --domain study-a ./dicom
```

Use `-b, --batch-size <n>` to send up to `n` files per request. Each archive counts as one file.

</CliCommand>

<CliCommand args="[options] [series...]">

### circus-cli series export

Download each series as a separate volume (`0.mhd`, `0.raw` and `0.json`). See [export options](#exporting-data).

Append `:start:end:delta` to the UID to [choose an image range](/docs/users/selecting-series#choosing-an-image-range). This example selects images 1 through 96.

```bash
circus-cli series export 2.25.10293847561001:1:96:1 -o ./volumes
```

<Note>

If image numbers have gaps, `series export` and `series pack-for-job` use only the first continuous range by default.

</Note>

</CliCommand>

<CliCommand args="[options] [series...]">

### circus-cli series pack-for-job

Prepare up to ten series as inputs to **one CAD job**. The files are numbered in input order (`0.mhd`, `1.mhd`, etc.) and saved together under the first series UID. Use `--outdir`, `--tgz` or `--zip` as for [export](#exporting-data).

Omit the series to [select inputs interactively](/docs/users/circus-cli#selecting-images-interactively). This command does not submit a job.

</CliCommand>

<CliCommand args="<series-uid> --to <domain>">

### circus-cli series change-domain

Move one series to another [domain](/docs/admin/importing-dicom#moving-series-between-domains). This requires administrative privileges.

</CliCommand>

<CliCommand args="<series-uid> [--force] [--yes]">

### circus-cli series delete

[Delete the series](/docs/users/series-search#deleting-a-series) and its DICOM images. Even with [`--force`](#deleting-a-series-or-case), any case revision or CAD job that uses the series prevents deletion.

</CliCommand>

## Cases

<CliCommand args="[options] [condition]">

### circus-cli case search

Find cases by [search condition](#searching), such as `'tag:Teaching status:approved'`.

</CliCommand>

<CliCommand args="<case-id> [--json]">

### circus-cli case show

Display the latest revision and its input series. Use `--json` or redirect the output to include all revisions.

</CliCommand>

<CliCommand args="[options] [series...]">

### circus-cli case create

[Create a case](/docs/users/new-case) and print its ID. Choose the project with `--project <id-or-name>` and supply series UIDs with optional [image ranges](#circus-cli-series-export). Omit either to choose interactively. Use `--tags` for comma-separated tags.

```bash
circus-cli case create --project "Lung CT Study" 2.25.10293847561001
```

</CliCommand>

<CliCommand args="[options] [case-id...]">

### circus-cli case addrev

Open the latest revision in your editor and save a new revision. You can also [read case IDs from a file](#reading-ids-from-files).

`--status <status>`
: Choose a [revision status](/docs/users/case-detail#saving-a-revision) enabled for the project.

`-e, --exec <cmd>`
: Pass the latest revision as JSON to a command and read one revision from its output. Add `-a, --all-revs` to pass the entire history as an array.

`-d, --desc <message>`, `-D, --edit-desc`
: Supply a message directly or take it from the editor or command output. Otherwise the CLI prompts for a message.

`-y, --yes`
: Skip the preview and confirmation. Requires `-d` or `-D`.

Here, `cat` keeps the annotations unchanged.

```bash
circus-cli case addrev -e cat --status approved \
  -d "Checked the vessel branch" 01gktktrqh63mdyfjpzzqey36n
```

</CliCommand>

<CliCommand args="[options] [case-id...]">

### circus-cli case export

[Export images and annotations](/docs/users/case-detail#exporting-data) from the latest revision of each case. See [export options](#exporting-data).

`-c, --combined`
: Combine voxel labels into one volume per series.

`--full-original-volume`
: Include all images from the original series.

`-l, --crlf`
: Use CRLF line endings in MHD headers.

</CliCommand>

<CliCommand args="<case-id> [--force] [--yes]">

### circus-cli case delete

[Delete the case](/docs/users/case-search#deleting-a-case) and all its revisions. The original DICOM images remain. See [deletion options](#deleting-a-series-or-case).

</CliCommand>

## CAD Jobs

<CliCommand args="[options] [condition]">

### circus-cli job search

Find jobs by [search condition](#searching), such as `'status:failed createdAt:>=-2w'`.

</CliCommand>

<CliCommand args="<job-id> [--json]">

### circus-cli job show

Inspect the job, input series, results, feedback, output files and log interactively. Use `--json` or redirect the output for the job record as JSON.

</CliCommand>

<CliCommand args="[options] [series...]">

### circus-cli job create

[Register a job](/docs/users/managing-jobs) and print its ID. Supply `--plugin <id-or-name>` and series UIDs with optional [image ranges](#circus-cli-series-export), or choose interactively. Use the plug-in ID if several versions share a name.

`--priority <integer>`
: Set the priority (default 0). Higher values go first.

`--watch`
: Follow the job after submission. The ID goes to standard output and the log to standard error.

</CliCommand>

<CliCommand args="[--once] [--json]">

### circus-cli job queue

Show your queued and running jobs. The display refreshes every three seconds. Press `q` or Ctrl+C to exit. Use `--once` for a single snapshot (the default outside a terminal) or `--json` for a JSON array.

</CliCommand>

<CliCommand args="<job-id> [--quiet]">

### circus-cli job watch

Follow the job status and log until the job ends. Use `--quiet` to wait without printing them. The exit status is 0 for a finished job and 1 for other final states. Ctrl+C stops watching and leaves the job running.

</CliCommand>

<CliCommand args="[--kill] <job-id...>">

### circus-cli job cancel

Cancel waiting jobs, one request per ID. If processing has started, use `--kill` to [request a stop](/docs/users/managing-jobs#changing-or-cancelling-a-job). Once CIRCUS starts collecting results, cancellation is unavailable.

</CliCommand>

<CliCommand args="<job-id>">

### circus-cli job results

Print the CAD results as JSON. Use `job show --json` for the complete job record, including feedback.

</CliCommand>

<CliCommand args="<job-id> [path] [-o <file>]">

### circus-cli job attachments

List the relative paths of the output files. Supply a path to write that file to standard output or add `-o, --out <file>` to save it.

</CliCommand>

<CliCommand args="[options] [job-id...]">

### circus-cli job export

Download jobs with status `finished`. Each job folder contains `job.json` with results and feedback, and `output/` with the files and logs. Jobs in any other state cause an error. Use [`--skip-on-error`](#exporting-data) to continue.

`-n, --no-attachments`
: Save only `job.json`.

`--include <glob...>`
: Include files matching any of the patterns relative to `output/`. Quote the patterns. This option cannot be combined with `-n`.

```bash
circus-cli job export 01j14hkbqncb4n8wcc5an5m9zc --include '*.mhd' '*.raw'
```

</CliCommand>

## My Lists

<CliCommand args="[--json]">

### circus-cli mylist list

List your [My Lists](/docs/users/search-preset#my-list) and those shared with you, including their IDs.

</CliCommand>

<CliCommand args="<list-id> [--ids | --json]">

### circus-cli mylist show

Show a list and its item IDs. `--ids` prints all IDs, including items you cannot open. To get only the items you can view, use the corresponding search command with `--mylist <list-id> --all --ids`.

</CliCommand>

<CliCommand args="<type> <name>">

### circus-cli mylist create

Create a private list and print its ID. The type is `series`, `case` or `job`.

</CliCommand>

<CliCommand args="<list-id> [ids...]">

### circus-cli mylist add

Add items you can view to a list you can edit. Supply IDs directly or use [`--ids-from`](#reading-ids-from-files).

</CliCommand>

<CliCommand args="<list-id> [ids...]">

### circus-cli mylist remove

Remove items by ID or [`--ids-from`](#reading-ids-from-files). The series, cases or jobs remain in CIRCUS.

</CliCommand>

## API Requests and Binary Data

Use the paths in the [](/docs/dev/api-reference) relative to your configured endpoint. For example, use `circus-cli api get series` if the endpoint ends in `/api/`.

<CliCommand args="<resource>">

### circus-cli api get

Send a GET request. Use `-q, --query` for parameters such as `limit=10` and `-n, --no-pretty` to disable JSON formatting.

</CliCommand>

<CliCommand args="<resource>">

### circus-cli api post

Send a POST request with JSON from standard input. Use `--yaml` for YAML or `--bin` for binary data.

</CliCommand>

<CliCommand args="<resource>">

### circus-cli api put

Send a PUT request with the same input options as `api post`.

</CliCommand>

<CliCommand args="<resource>">

### circus-cli api patch

Send a PATCH request with the same input options as `api post`.

</CliCommand>

<CliCommand args="[file...]">

### circus-cli blob post

Upload binary data, such as a voxel mask, by its SHA-1 hash. Omit the files to read from standard input.

</CliCommand>

<CliCommand args="<hash...> [-o <dir>]">

### circus-cli blob get

Write a BLOB to standard output. Use `-o, --out <dir>` to download several BLOBs as files named by their hashes.

</CliCommand>
