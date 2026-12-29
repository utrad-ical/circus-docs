---
title: CIRCUS CLI
---

`circus-cli` is a command-line client for CIRCUS. It uses the same API as the web interface, so you can perform some of the same operations from a terminal or a script on your computer.

You use the same CIRCUS account in the browser and on the command line. The CLI uses a permanent access token and runs commands with your account's permissions.

For example, you can review cases in the browser, tag the ones you want to include in a study, then use `circus-cli` to [download them together](#circus-cli-case-export).

## Connecting to CIRCUS

1. Open "Tool" → "Access Tokens" to [create a token](/docs/users/access-token#creating-a-token). If you cannot create one, ask your administrator.
1. Run `circus-cli auth login` on your computer.
1. Enter the API endpoint, such as `https://circus.example.org/api/`, including the final slash. Paste the token at the next prompt.

The CLI saves the connection on your computer. Run the following command to see your permissions for each domain, project and plug-in version.

```bash
circus-cli auth status
```

`circus-cli auth logout` removes the saved connection. To revoke the token itself, remove it under "Tool" → "Access Tokens".

## Searching Series, Cases and Jobs

In a web search, click "Edit conditions as text" and copy the query. Pass it to the corresponding search command as a single argument. The examples below use single quotes in Bash.

```bash
circus-cli series search 'modality:CT seriesDescription:Chest*'
circus-cli case search 'status:review'
circus-cli job search 'status:failed createdAt:>=-2w'
```

See [](/docs/users/search-conditions) for the available fields and operators.

All three commands display one page of results as a table.

`--sort <field>`
: Sort by a field. Use `--sort -createdAt` for newest first.

`--limit <n>`, `--page <n>`
: Set the page size (up to 200) and page number (starting at 1).

`--ids`
: Print only the series UIDs, case IDs or job IDs, one per line.

`--json`
: Print the API response as JSON.

## Working with Series

Replace the domain, project, plug-in and series UID in the examples with values from your installation.

<CliCommand args="[options] <path...>">

### circus-cli series import

Uploads DICOM files from your computer. You can specify files, folders (including subfolders), ZIP archives or `.tar.gz` archives. If you omit `--domain`, the CLI selects the only available destination or asks you to choose one.

```bash
circus-cli series import --domain study-a ./dicom
```

</CliCommand>

<CliCommand args="[options] [series...]">

### circus-cli series export

Downloads image volumes in the format used as input to CAD plug-ins. The archive contains an MHD header, raw voxel data and a JSON file for each series.

```bash
circus-cli series export 2.25.10293847561001:1:96:1
```

</CliCommand>

For series export, case creation and job submission, use a Series Instance UID on its own for the automatic range. Append `:start:end:delta` to [choose an image range](/docs/users/selecting-series#choosing-an-image-range). The example above selects images 1 through 96.

<CliCommand args="<seriesUid> --to <domain>">

### circus-cli series change-domain

Moves one series to another [domain](/docs/admin/importing-dicom#moving-series-between-domains). This requires administrative privileges.

```bash
circus-cli series change-domain 2.25.10293847561001 --to study-a
```

</CliCommand>

## Working with Cases

<CliCommand args="[options] [series...]">

### circus-cli case create

[Creates a case](/docs/users/new-case) and prints its ID. Run the command without arguments to choose a project and series interactively.

```bash
circus-cli case create --project "Lung CT Study" 2.25.10293847561001
```

</CliCommand>

<CliCommand args="[options] <case-id...>">

### circus-cli case addrev

Opens the latest revision in your editor. Use `--status` to select a [status](/docs/users/case-detail#saving-a-revision) enabled for the project and `-d` to supply a message.

Use `-e` to pass the revision JSON through a command instead. Here, `cat` keeps the annotations unchanged.

```bash
circus-cli case addrev -e cat --status approved \
  -d "Checked the vessel branch" 01gktktrqh63mdyfjpzzqey36n
```

</CliCommand>

<CliCommand args="[options] <case-id...>">

### circus-cli case export

Downloads the latest saved revision of each case, including [images and annotations](/docs/users/case-detail#exporting-data).

For example, save the IDs of up to 200 cases tagged <Tag>Teaching</Tag>. Check the list, then use `--file` to export those cases to a new folder.

```bash
circus-cli case search 'tag:Teaching' --limit 200 --ids > teaching.txt
circus-cli case export --file teaching.txt --outdir ./teaching
```

The CLI groups cases into archives of ten by default. Use `--batch-size` to change the number of cases per archive or `--combined` to combine voxel labels into one volume per series.

</CliCommand>

## Submitting CAD Jobs

<CliCommand args="[options] [series...]">

### circus-cli job create

[Registers a job](/docs/users/managing-jobs) and prints its ID. Use the plug-in ID from `circus-cli auth status` if several versions share a name.

```bash
circus-cli job create --plugin "Branch Finder" 2.25.10293847561001
```

You can follow the job in [](/docs/users/plugin-job-search) in the browser.

</CliCommand>

## Other Commands

Use `circus-cli mylist show` to list your [My Lists](/docs/users/search-preset#my-list). For scripts, `blob` transfers binary data and `api` sends requests directly to the [CIRCUS API](/docs/dev/api-intro).

Run `circus-cli --help` to list commands. Add `--help` to a command, such as `circus-cli case export --help`, to see its options.

For server maintenance, see [](/docs/admin/admin-cli).
