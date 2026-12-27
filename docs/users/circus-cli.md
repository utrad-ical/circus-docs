---
title: CIRCUS CLI
---

`circus-cli` is a command-line client for CIRCUS. It uses the same API as the web interface, so you can perform some of the same operations from a terminal or a script on your computer.

You use the same CIRCUS account in the browser and on the command line. To sign in to the CLI, you use an access token you create in the web interface. The CLI runs commands with your account's permissions.

For example, you can review cases in the browser, tag the ones you want to include in a study, then use `circus-cli` to [download them together](#circus-cli-case-export).

## Connecting to CIRCUS

1. In the web interface, open "Tool" → "Access Tokens" and [create a permanent access token](/docs/admin/access-token#via-web-ui).
1. Run `circus-cli auth login` on your computer.
1. Enter the API endpoint, such as `https://circus.example.org/api/`, including the final slash. Paste the token at the next prompt.

The CLI saves the connection on your computer. To check your account and see the domains, projects and plug-in versions you can use, run the following command.

```bash
circus-cli auth status
```

`circus-cli auth logout` removes the saved connection. To revoke the token itself, remove it under "Tool" → "Access Tokens".

## Searching Series, Cases and Jobs

In a web search, click "Edit conditions as text" and copy the query. Pass it to the corresponding search command as a single argument. The examples below use single quotes in Bash.

```bash
circus-cli series search 'modality:CT seriesDescription:Chest*'
circus-cli case search 'tag:"Needs review"'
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

Uploads DICOM files from your computer. You can specify files, folders (including subfolders), ZIP archives or `.tar.gz` archives. If you omit `--domain`, the CLI asks you to choose a domain you can access.

```bash
circus-cli series import --domain study-a ./dicom
```

</CliCommand>

<CliCommand args="[options] [series...]">

### circus-cli series export

Downloads image volumes in the format used as input to CAD plug-ins. The archive contains an MHD header, raw voxel data and a JSON file for each series. You need "Download Volume as Raw File".

```bash
circus-cli series export 2.25.10293847561001:1:96:1
```

</CliCommand>

For series export, case creation and job submission, use a Series Instance UID on its own for the automatic range. Append `:start:end:delta` to [choose an image range](/docs/users/series-search#choosing-an-image-range). The example above selects images 1 through 96.

## Working with Cases

<CliCommand args="[options] [series...]">

### circus-cli case create

[Creates a case](/docs/users/new-case) and prints its ID. You need "Read" and "Write" for the project. Run the command without arguments to choose a project and series interactively.

```bash
circus-cli case create --project "Lung CT Study" 2.25.10293847561001
```

</CliCommand>

<CliCommand args="[options] <case-id...>">

### circus-cli case export

Downloads the latest saved revision of each case, including [images and annotations](/docs/users/case-detail#exporting-data). You need "Read" for the project and "Download Volume as Raw File".

For example, save the IDs of up to 200 cases tagged "Reviewed". Check the list, then use `--file` to export those cases to a new folder.

```bash
circus-cli case search 'tag:Reviewed' --limit 200 --ids > reviewed.txt
circus-cli case export --file reviewed.txt --outdir ./reviewed
```

The CLI groups cases into archives of ten by default. Use `--batch-size` to change the number of cases per archive or `--combined` to combine voxel labels into one volume per series.

</CliCommand>

## Submitting CAD Jobs

<CliCommand args="[options] [series...]">

### circus-cli job create

[Registers a job](/docs/users/managing-jobs) and prints its ID. You need "Read" and "Execute" for the plug-in version. Use the plug-in ID from `circus-cli auth status` if several versions share a name.

```bash
circus-cli job create --plugin "Branch Finder" 2.25.10293847561001
```

You can follow the job in [](/docs/users/plugin-job-search) in the browser.

</CliCommand>

## Other Commands

Use `circus-cli mylist show` to list your [My Lists](/docs/users/search-preset#my-list). For scripts, `case addrev` adds a revision to a case, `blob` transfers binary data and `api` sends requests directly to the [CIRCUS API](/docs/dev/api-intro).

Run `circus-cli --help` to list commands. Add `--help` to a command, such as `circus-cli case export --help`, to see its options.

For server maintenance, see [](/docs/admin/admin-cli).
