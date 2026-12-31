---
title: CIRCUS CLI Reference
sidebar_label: CLI Reference
---

import { CliReference, Command, SharedOptions } from '../../src/components/mdx/CliReference.tsx';

See [](/docs/users/circus-cli) for setup and recipes. Open a command for examples and options, or use `--help` in the terminal. Replace the sample IDs and paths with your own.

`< >` marks a required value, `[ ]` an optional argument and `...` multiple values. The examples use Bash.

<CliReference>

<SharedOptions name="search">

`--mylist <id>`
: Search within a [My List](#my-lists). Only items you can view are returned.

`--sort <field>`
: Prefix the field with `-` for descending order, e.g. `--sort -createdAt`.

`--limit <n>`
: Set the page size, up to 200 items.

`--page <n>`
: Select a page, starting at 1.

`--all`
: Fetch every page. Omit `--page`.

`--ids`
: Print one ID per line for use with [`--ids-from`](/docs/users/circus-cli#exporting-cases-from-search-results).

`--json`
: Print the search response as JSON instead of a table.

</SharedOptions>

<SharedOptions name="show">

`--json`
: Print the full record as JSON. This is the default when piping or redirecting output.

</SharedOptions>

<SharedOptions name="ids">

`-f, --ids-from <file...>`
: Read [one ID per line](/docs/users/circus-cli#exporting-cases-from-search-results) instead of specifying IDs on the command line. Blank lines and lines starting with `#` are ignored.

</SharedOptions>

<SharedOptions name="output">

`-o, --outdir <dir>`
: Choose the parent directory. The default is the current directory. Existing output folders and archives are never overwritten.

`--tgz`, `--zip`
: Save a `.tar.gz` or `.zip` archive instead of extracting the files.

</SharedOptions>

<SharedOptions name="continue">

`--skip-on-error`
: Continue with the next item after a failure. The command exits with status 1 if any item failed.

</SharedOptions>

<SharedOptions name="delete">

`-y, --yes`
: Skip confirmation. Required for non-interactive use.

`--force`
: Allow deletion even if the item is in a My List. This removes the item from **all users' lists**. You still need to confirm unless you also supply `--yes`.

</SharedOptions>

<SharedOptions name="request">

`-y, --yaml`
: Read YAML instead of JSON from standard input.

`-b, --bin`
: Send binary data as `application/octet-stream`. Cannot be combined with `--yaml`.

</SharedOptions>

## Connection

<Command name="auth login" description="Connect to CIRCUS with a permanent access token.">

Enter the [API endpoint and token](/docs/users/circus-cli#connecting-to-circus) at the prompts. The CLI saves them on this computer.

```bash
circus-cli auth login
```

</Command>

<Command name="auth status" description="Check the connection and your account permissions.">

Use the project IDs and plug-in IDs in the output to select a project or a specific CAD version.

```bash
circus-cli auth status
```

</Command>

<Command name="auth logout" description="Remove the saved connection from this computer.">

To revoke the token itself, remove it under [Access Tokens](/docs/users/access-token).

```bash
circus-cli auth logout
```

</Command>

## Series

<Command name="series search" args="[options] [condition]" description="Find DICOM series by modality, date or other criteria." shared="search">

Quote the [search condition](/docs/users/search-conditions) as one argument. This example saves all matching Series Instance UIDs for a later export.

```bash
circus-cli series search 'modality:CT seriesDescription:Chest*' \
  --all --ids > series.txt
```

</Command>

<Command name="series show" args="<series-uid> [--json]" description="Inspect image numbers, dimensions and DICOM parameters." shared="show">

```bash
circus-cli series show 2.25.10293847561001
```

</Command>

<Command name="series import" args="[options] <path...>" description="Upload DICOM files, folders or archives.">

Supply files, folders (including subfolders), ZIP or `.tar.gz` archives. See [upload limits](/docs/users/series-import).

```bash
circus-cli series import --domain study-a ./dicom
```

`-d, --domain <domain>`
: Choose the destination. If omitted, the CLI selects the only available destination or asks you to choose one.

`-b, --batch-size <n>`
: Send up to `n` files per request. Each archive counts as one file.

</Command>

<Command name="series export" args="[options] [series...]" description="Download each series as a separate MHD volume." shared="ids output continue">

Each folder or archive is named after the series UID and contains `0.mhd`, `0.raw` and `0.json`. To group several series as inputs to one job, use [`pack-for-job`](#circus-cli-series-pack-for-job).

```bash title="Download the series listed in series.txt"
circus-cli series export --ids-from series.txt -o ./volumes
```

Append `:start:end:delta` to a UID to [choose an image range](/docs/users/selecting-series#choosing-an-image-range). If image numbers have gaps, only the first continuous range is exported by default.

```bash title="Export images 1 through 96"
circus-cli series export 2.25.10293847561001:1:96:1 --zip
```

</Command>

<Command name="series pack-for-job" args="[options] [series...]" description="Package up to ten series as inputs to one CAD job." shared="output">

The files are numbered in input order (`0.mhd`, `1.mhd`, etc.) in one folder or archive named after the first series UID. This command does not submit a job.

```bash
circus-cli series pack-for-job 2.25.10293847561001 2.25.10293847561002 --tgz
```

Omit the series to [select inputs interactively](/docs/users/circus-cli#selecting-images-interactively). As with [`series export`](#circus-cli-series-export), the default is the first continuous range of each series.

</Command>

<Command name="series change-domain" args="<series-uid> --to <domain>" description="Move one series to a different domain.">

[Changing the domain](/docs/admin/importing-dicom#moving-series-between-domains) requires administrative privileges and affects who can access the series.

```bash
circus-cli series change-domain 2.25.10293847561001 --to study-a
```

</Command>

<Command name="series delete" args="<series-uid> [--force] [--yes]" description="Permanently delete one series and its DICOM images." shared="delete">

Review the summary before confirming [deletion](/docs/users/series-search#deleting-a-series). Any case revision or CAD job using the series prevents deletion, even with `--force`.

```bash
circus-cli series delete 2.25.10293847561001
```

</Command>

## Cases

<Command name="case search" args="[options] [condition]" description="Find cases by project, tag or revision status." shared="search">

This [query](/docs/users/search-conditions) finds cases tagged <Tag>Teaching</Tag> whose latest revision is marked <RevisionStatus>Approved</RevisionStatus>.

```bash
circus-cli case search 'tag:Teaching status:approved' --all --ids > cases.txt
```

</Command>

<Command name="case show" args="<case-id> [--json]" description="Inspect a case and its latest revision." shared="show">

The summary lists the input series, image ranges and label counts. The JSON record includes all revisions.

```bash
circus-cli case show 01gktktrqh63mdyfjpzzqey36n --json > case.json
```

</Command>

<Command name="case create" args="[options] [series...]" description="Create a case and print its ID.">

Supply series UIDs with optional [image ranges](/docs/users/selecting-series#choosing-an-image-range). Omit the project or series to [choose interactively](/docs/users/circus-cli#selecting-images-interactively).

```bash
circus-cli case create --project "Lung CT Study" 2.25.10293847561001
```

`--project <id-or-name>`
: Select the [project](/docs/users/new-case) for the new case.

`--tags <tags>`
: Set the initial tags as a comma-separated list.

</Command>

<Command name="case addrev" args="[options] [case-id...]" description="Save a new revision from an editor or a script." shared="ids">

By default, the CLI opens the latest revision in your editor and shows the changes before saving. Here, `cat` passes the annotations through unchanged.

```bash title="Approve a revision and supply a message"
circus-cli case addrev -e cat --status approved \
  -d "Checked the vessel branch" 01gktktrqh63mdyfjpzzqey36n
```

`--status <status>`
: Choose a [revision status](/docs/users/case-detail#saving-a-revision) enabled for the project.

`-e, --exec <cmd>`
: Pass the latest revision as JSON to a command and read one revision from its output.

`-a, --all-revs`
: With `--exec`, pass the entire history as an array. The command must still return one revision.

`-d, --desc <message>`
: Supply the revision message instead of entering it at the prompt.

`-D, --edit-desc`
: Take the message from the editor or command output. Omit `-d`.

`-y, --yes`
: Skip the preview and confirmation. Requires `-d` or `-D`.

</Command>

<Command name="case export" args="[options] [case-id...]" description="Download images and annotations from the latest saved revision." shared="ids output continue">

Each case has its own folder or archive named after the case ID. See [Exporting Data](/docs/users/case-detail#exporting-data) for the file layout.

```bash title="Export the cases in cases.txt with combined labels"
circus-cli case export --ids-from cases.txt --combined -o ./training
```

`-c, --combined`
: Combine voxel labels into one volume per series.

`--full-original-volume`
: Include all images from the original series.

`-l, --crlf`
: Use CRLF line endings in MHD headers.

</Command>

<Command name="case delete" args="<case-id> [--force] [--yes]" description="Permanently delete one case and all its revisions." shared="delete">

Review the summary before confirming [deletion](/docs/users/case-search#deleting-a-case). The original DICOM images remain.

```bash
circus-cli case delete 01gktktrqh63mdyfjpzzqey36n
```

</Command>

## CAD Jobs

<Command name="job search" args="[options] [condition]" description="Find CAD jobs by plug-in, date or status." shared="search">

This [query](/docs/users/search-conditions) lists failed jobs registered in the past two weeks, newest first.

```bash
circus-cli job search 'status:failed createdAt:>=-2w' --sort -createdAt
```

</Command>

<Command name="job show" args="<job-id> [--json]" description="Inspect inputs, results, files, logs and feedback." shared="show">

In a terminal, select a section from the menu. Choose "Files" to save a single attachment. The JSON record includes results and feedback, but the files and log are separate.

```bash
circus-cli job show 01j14hkbqncb4n8wcc5an5m9zc
```

</Command>

<Command name="job create" args="[options] [series...]" description="Register a CAD job and print its ID.">

Supply series UIDs with optional [image ranges](/docs/users/selecting-series#choosing-an-image-range). Omit the plug-in or series to [choose interactively](/docs/users/circus-cli#selecting-images-interactively).

```bash title="Submit a job and follow its log"
circus-cli job create --plugin "Branch Finder" 2.25.10293847561001 --watch
```

`--plugin <id-or-name>`
: Select the CAD plug-in. Use its ID from [`auth status`](#circus-cli-auth-status) if several versions share a name.

`--priority <integer>`
: Set the priority (default 0). Higher values go first.

`--watch`
: [Follow the job](#circus-cli-job-watch) after submission. The job ID goes to standard output and the log to standard error.

</Command>

<Command name="job queue" args="[--once] [--json]" description="Monitor your queued and running jobs.">

The [queue](/docs/users/managing-jobs#following-the-job-queue) refreshes every three seconds in a terminal. Press `q` or Ctrl+C to exit.

```bash
circus-cli job queue
```

`--once`
: Print one snapshot and exit. This is the default outside a terminal.

`--json`
: Print a single snapshot as a JSON array.

</Command>

<Command name="job watch" args="<job-id> [--quiet]" description="Follow a job's status and log until it ends.">

Ctrl+C stops watching and leaves the job running. The command exits with status 0 for a finished job and 1 for other final states.

```bash title="Save the results only if the job finishes successfully"
job_id=01j14hkbqncb4n8wcc5an5m9zc
circus-cli job watch "$job_id" --quiet &&
  circus-cli job results "$job_id" > results.json
```

`--quiet`
: Wait without printing the status or log.

</Command>

<Command name="job cancel" args="[--kill] <job-id...>" description="Cancel waiting jobs or request a stop during execution.">

By default, the command cancels only jobs still in the queue. It sends a separate request for each ID.

```bash title="Cancel only if the job is still waiting"
circus-cli job cancel 01j14hkbqncb4n8wcc5an5m9zc
```

`--kill`
: Also [request a stop](/docs/users/managing-jobs#changing-or-cancelling-a-job) during input preparation, transfer or CAD execution. Once result collection begins, cancellation is unavailable.

</Command>

<Command name="job results" args="<job-id>" description="Print the CAD results as JSON.">

```bash
circus-cli job results 01j14hkbqncb4n8wcc5an5m9zc > results.json
```

For the full job record, including feedback, use [`job show`](#circus-cli-job-show) with `--json`.

</Command>

<Command name="job attachments" args="<job-id> [path] [-o <file>]" description="List the output files or download one attachment.">

Omit the path to list files. Supply a relative path from that list to write the file to standard output.

```bash
circus-cli job attachments 01j14hkbqncb4n8wcc5an5m9zc
circus-cli job attachments 01j14hkbqncb4n8wcc5an5m9zc results.json -o local.json
```

`-o, --out <file>`
: Save the attachment to a new file.

</Command>

<Command name="job export" args="[options] [job-id...]" description="Download finished jobs with results, feedback and output files." shared="ids output continue">

Each job folder or archive contains `job.json` with results and feedback, and `output/` with files and logs. Only jobs with status `finished` can be exported. Use `--skip-on-error` to continue past other jobs.

```bash title="Include only MHD headers and voxel data alongside job.json"
circus-cli job export 01j14hkbqncb4n8wcc5an5m9zc --include '*.mhd' '*.raw'
```

`-n, --no-attachments`
: Save only `job.json`.

`--include <glob...>`
: Include files matching any of the patterns relative to `output/`. Quote the patterns. Cannot be combined with `-n`.

</Command>

## My Lists

<Command name="mylist list" args="[--json]" description="Find your lists and those shared with you.">

The table includes the type, ID and owner of each [My List](/docs/users/search-preset#my-list). Use `--json` for JSON output.

```bash
circus-cli mylist list
```

</Command>

<Command name="mylist show" args="<list-id> [--ids | --json]" description="Show one list and the IDs of its items.">

```bash
circus-cli mylist show 01j14hkbqncb4n8wcc5an5m7z0 --ids
```

`--ids`
: Print all IDs, including items you cannot open. For only the items you can view, use the corresponding search command with `--mylist <list-id> --all --ids`.

`--json`
: Print the list as JSON.

</Command>

<Command name="mylist create" args="<type> <name>" description="Create a private list and print its ID.">

Choose `series`, `case` or `job` as the type.

```bash
circus-cli mylist create case "Teaching set"
```

</Command>

<Command name="mylist add" args="<list-id> [ids...]" description="Add items to a list you can edit." shared="ids">

Supply items you can view, of the same type as the list.

```bash title="Add cases from a file"
circus-cli mylist add 01j14hkbqncb4n8wcc5an5m7z0 --ids-from cases.txt
```

</Command>

<Command name="mylist remove" args="<list-id> [ids...]" description="Remove items from a list without deleting the data." shared="ids">

```bash title="Remove one case from a list"
circus-cli mylist remove 01j14hkbqncb4n8wcc5an5m7z0 01gktktrqh63mdyfjpzzqey36n
```

</Command>

## API Requests and Binary Data

Use paths from the [](/docs/dev/api-reference) relative to your configured endpoint. If the endpoint ends in `/api/`, use `series` for `/api/series`.

<Command name="api get" args="<resource> [options]" description="Send a GET request and print the response.">

```bash
circus-cli api get series -q limit=10
```

`-q, --query <query...>`
: Add query parameters as `key=value` pairs.

`-n, --no-pretty`
: Disable JSON formatting in the terminal.

</Command>

<Command name="api post" args="<resource> [options]" description="Send a POST request with data from standard input." shared="request">

```bash title="Create a private list from JSON"
echo '{"name":"Teaching","resourceType":"clinicalCases","public":false}' |
  circus-cli api post mylists
```

`-p, --put`, `-P, --patch`
: Send a PUT or PATCH request instead.

</Command>

<Command name="api put" args="<resource> [options]" description="Send a PUT request with data from standard input." shared="request">

```bash title="Replace all tags on a case"
echo '["Teaching"]' | circus-cli api put cases/01gktktrqh63mdyfjpzzqey36n/tags
```

</Command>

<Command name="api patch" args="<resource> [options]" description="Send a PATCH request with data from standard input." shared="request">

```bash title="Add a tag without changing existing tags"
echo '{"operation":"add","caseIds":["01gktktrqh63mdyfjpzzqey36n"],"tags":["Teaching"]}' |
  circus-cli api patch cases/tags
```

</Command>

<Command name="blob post" args="[file...]" description="Upload binary data, such as a voxel mask.">

The CLI calculates the SHA-1 hash of each file. Omit the files to read from standard input.

```bash
circus-cli blob post mask.raw
```

</Command>

<Command name="blob get" args="<hash...> [-o <dir>]" description="Download binary data by SHA-1 hash.">

```bash
circus-cli blob get 7c9718fd6a128ade0906dc1da03754bf287bdbb8 > mask.raw
```

`-o, --out <dir>`
: Write files named by their hashes to the specified directory. Required for multiple BLOBs.

</Command>

</CliReference>
