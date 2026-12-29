---
title: Admin CLI
---

The **Admin CLI** (`circus`) runs inside the API container. Use it to check or migrate the database, update series parameters and manage access tokens.

<Note>

To import series or export cases from your computer, use [circus-cli](/docs/users/circus-cli).

</Note>

## Running a Command

Open a terminal in the folder containing `compose.yaml`. With the API running, prefix each command with `docker compose exec api`. Add `--help` to list commands or see the options for a specific command.

```bash
docker compose exec api circus --help
docker compose exec api circus db check --help
```

<Tip>

To save typing, you can define `alias dcc='docker compose exec api circus'` in Bash. With this, the second command can be shortened to `dcc db check --help`. To make the alias permanent, add the definition to your `~/.bashrc` file.

</Tip>

In the headings below, angle brackets mark required values, square brackets mark optional arguments and `...` means you can supply several values.

## Database

<CliCommand args="[options] [model...]">

### circus db check

Performs schema validation and additional consistency checks.

`[model...]`
: Limit the check to the named models. By default, all models are checked.

`--documents-only`
: Skip the domain and attribute checks.

`--attributes-only`
: Check only case and label attributes. Omit the model names or specify `clinicalCase`.

Use at most one of the two options. Invalid records cause the command to exit with status 1. Warnings alone do not change the exit status.

```bash title="Check users and groups"
docker compose exec api circus db check user group
```

</CliCommand>

<CliCommand>

### circus db migrate

Initializes a new database or applies pending migrations to an existing one. If the database is already up to date, the command makes no changes.

During [installation](/docs/admin/installation#initialize-the-database) or an [upgrade](/docs/admin/migration-v2), the API may be stopped. With MongoDB running, use a temporary API container.

```bash
docker compose run --rm api circus db migrate
```

</CliCommand>

## Series

<CliCommand args="<condition> --to <domain>">

### circus series change-domain

Moves matching series together to an existing [domain](/docs/admin/importing-dicom#moving-series-between-domains). Use the same [search conditions](/docs/users/search-conditions) as for `circus-cli series search`.

```bash title="Move the series of one study from default to study-a"
docker compose exec api circus series change-domain \
  'domain:default studyUid:2.25.10293847100' --to study-a
```

Check the destination and the counts of series, cases and jobs before confirming. Series already in the destination are skipped. If any selected series cannot move, the command leaves all series in place.

</CliCommand>

<CliCommand args="[--max-date <date>]">

### circus series refresh-parameters

Updates the parameters stored for each series by reading the DICOM image with the lowest instance number. The original DICOM files stay unchanged.

`--max-date <date>`
: Include only series registered in CIRCUS at or before this time. The scan date does not affect selection.

```bash title="Refresh series registered through the end of 2025 (UTC)"
docker compose exec api circus series refresh-parameters \
  --max-date 2025-12-31T23:59:59.999Z
```

</CliCommand>

## Access Tokens

<CliCommand args="[options] <user>">

### circus token issue

Issues a [permanent access token](/docs/users/access-token) for an existing user, even if they cannot create one themselves. The command prints the token in the terminal. It counts toward the user's limit of 10 permanent tokens.

`<user>`
: Login name or email address of an existing user.

`-d, --description <description>`
: A description shown under "Tool" → "Access Tokens".

```bash
docker compose exec api circus token issue dicom-import -d "DICOM Storage Server"
```

</CliCommand>

<CliCommand args="[-a | --all]">

### circus token clear

Signs **all users** out of the web UI. By default, permanent access tokens remain valid.

`-a, --all`
: Also revoke every permanent token. Applications using those tokens will lose access.

To revoke a single token, use [Access Tokens](/docs/users/access-token#removing-a-token) in the web UI.

</CliCommand>

## Utilities

<CliCommand args="<file>">

### circus util dump-dicom

Prints the fields that CIRCUS reads from one DICOM file. The output can include patient information.

`<file>`
: Path to a DICOM file inside the API container.

```bash title="Read sample.dcm from the current folder"
docker compose run --rm -v "$PWD/sample.dcm:/sample.dcm:ro" api \
  circus util dump-dicom /sample.dcm
```

</CliCommand>

<CliCommand>

### circus util hash-password

Prompts for a password twice and prints its hash. This command does not change any user's password.

```bash
docker compose exec api circus util hash-password
```

</CliCommand>

<CliCommand>

### circus util ulid

Prints a new lowercase ULID, the identifier format used for cases and jobs.

```bash
docker compose exec api circus util ulid
```

</CliCommand>
