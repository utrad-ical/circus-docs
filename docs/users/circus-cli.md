---
title: CIRCUS CLI
---

`circus-cli` is a command-line client for CIRCUS. It uses the same API as the web interface. For example, you can tag cases in the browser and download the images and annotations for all of them from a terminal.

This page uses Bash examples. See [](/docs/users/circus-cli-reference) for individual commands and options. For server maintenance, see [](/docs/admin/admin-cli).

## Connecting to CIRCUS

1. In the web interface, open "Tool" → "Access Tokens" and [create a permanent access token](/docs/users/access-token#creating-a-token). If you cannot create one, ask your administrator.
1. Run `circus-cli auth login` on your computer.
1. Enter the API endpoint, such as `https://circus.example.org/api/`, including the final slash. Paste the token at the next prompt.

The CLI saves the connection on your computer. It uses the account that issued the token. Check which domains, projects and plug-ins you can access with the following command.

```bash
circus-cli auth status
```

## CLI Recipes

### Searching Series, Cases and Jobs

In a web search, click "Edit conditions as text" and copy the query. Pass it to the corresponding search command as a single argument.

```bash
circus-cli series search 'modality:CT seriesDescription:Chest*'
circus-cli case search 'status:review'
circus-cli job search 'status:failed createdAt:>=-2w'
```

By default, you see the first 20 matches. Add `--all` for all pages or `--ids` for just the IDs, one per line. See [](/docs/users/search-conditions) for the available fields and operators.

### Selecting Images Interactively

If you don't know the series UID, run `circus-cli case create` or `circus-cli job create` without arguments. Choose a project or CAD plug-in, then select "Search" or "Choose from My Lists".

For a second input, "From the same study" shows other series in the first series' study. Select an input to [change its image range](/docs/users/selecting-series#choosing-an-image-range) before submitting.

### Exporting Cases from Search Results

Suppose you have tagged cases with <Tag>Teaching</Tag> and want to export those marked <RevisionStatus>Approved</RevisionStatus>. Save their IDs to a text file.

```bash
circus-cli case search 'tag:Teaching status:approved' --all --ids > teaching.txt
```

Review the file and remove any IDs you want to exclude. Pass the file to `--ids-from` to [export the latest revision](/docs/users/case-detail#exporting-data) of each case.

```bash
circus-cli case export --ids-from teaching.txt --outdir ./teaching
```

Each case has its own folder under `./teaching`. You can use the same `--ids` and `--ids-from` combination with series and jobs.

### Saving a Search Result to My List

To keep the selection in CIRCUS, create a private [My List](/docs/users/search-preset#my-list). The first command prints the new list ID, which Bash saves in `list_id`.

```bash
list_id=$(circus-cli mylist create case "Teaching set")
circus-cli mylist add "$list_id" --ids-from teaching.txt
```

You can now open the list under "Case" → "My List". To find cases in the list that were updated in the past week, use `--mylist`.

```bash
circus-cli case search 'updatedAt:>=-7d' --mylist "$list_id"
```

### Editing Cases with Scripts

Use [`case addrev`](/docs/users/circus-cli-reference#circus-cli-case-addrev) with `-e` (`--exec`) to run a command once per case. The command reads the latest revision as JSON from standard input and writes one complete revision to standard output. Saving adds a new revision to the case.

Suppose your project has a Boolean [case attribute](/docs/users/new-case#tags-revision-status-and-attributes) named `training`. Save the [IDs of the cases you selected](#exporting-cases-from-search-results) in `training.txt`, then use `jq` to set the attribute for each case.

```bash
circus-cli case addrev --ids-from training.txt \
  -e "jq '.attributes.training = true'" \
  -d "Include in the training set"
```

The CLI shows the changes for each case. Choose **Save**, **Skip this case** or **Abort**. Aborting leaves earlier saves intact.

For more complex edits, you can use a Python script. This one renames labels called "Branch" across all series in a case, keeping their shapes and attributes.

```python title="rename_labels.py"
import json
import sys

revision = json.load(sys.stdin)
for series in revision["series"]:
    for label in series["labels"]:
        if label["name"] == "Branch":
            label["name"] = "Vessel branch"

json.dump(revision, sys.stdout)
```

```bash
circus-cli case addrev 01gktktrqh63mdyfjpzzqey36n \
  -e "python3 rename_labels.py" -d "Rename Branch labels"
```

Both examples keep the current revision status. Once you have checked the changes, you can add `--yes` to skip the preview and confirmation. For unattended use, supply a message with `-d` as shown above, or use `-D` to take it from the script's `description` field.

### Running CAD and Saving the Results

Use the plug-in name and series UID from your installation. With `--watch`, the CLI displays the log while the job runs. Only the job ID goes to standard output, so you can capture it in a variable.

```bash
job_id=$(circus-cli job create --watch --plugin "Branch Finder" 2.25.10293847561001)
```

After the job finishes, save the result as JSON or [export the job](/docs/users/circus-cli-reference#circus-cli-job-export) with its feedback and output files.

```bash
circus-cli job results "$job_id" > results.json
circus-cli job export "$job_id" --outdir ./results
```

Pressing Ctrl+C while watching stops the display. The job continues on the server. Use `circus-cli job queue` to find its ID and `circus-cli job watch <job-id>` to resume watching.
