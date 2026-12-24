---
title: Admin CLI
---

You can use Admin CLI to perform some administrative tasks.

## Accessing Admin CLI

Attach the container and run the following:

```shell-session title="Inside the container"
$ cd /var/circus/packages/circus-api
$ node circus
```

In the rest of this page, the CLI command is simply referred to as `circus`.

## See the List of Commands

You can check the list of available subcommands by invoking the `circus` command without arguments:

```shell-session
$ circus
CIRCUS-API CLI version 0.4.0

Usage: circus [command]

Available commands:
  add-permanent-token
  clear-token
  db-check
  dump-dicom
  export-case
  generate-password-hash
  migrate
  refresh-series-parameters
  register-case
  register-plugin-job
  toEntry
  ulid
  help [command]
```

## Commands

<Note>

At the moment, only important commands whose function cannot be accessed via the web UI are explained here. You can use the help command to get more information about each command.

</Note>

To import DICOM files, use `circus-cli` on the computer that holds the files. See [](/docs/admin/importing-dicom).

### migrate

Sometimes, database migration is necessary when you update CIRCUS. CIRCUS API automatically detects it when the database in an old format, and prompts you to update the database.

```shell-session
$ circus migrate
```
