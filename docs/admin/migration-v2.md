---
title: Migrating from 1.x to 2.0
sidebar_label: Migrating from 1.x
---

This guide covers the upgrade from the CIRCUS 1.x Docker image with MongoDB 5.0. The examples use the default database name `circus-api` and data directory `/var/circus/data`. Replace `circus` in Docker commands with the name of your 1.x container.

<Warning>

CIRCUS 2.0 is in alpha. Try the upgrade on a separate host with a copy of your data first. Keep the original database, files, configuration and images for rollback.

</Warning>

## Before the Upgrade

### Prepare Docker Compose

CIRCUS 2.0 uses Docker Compose to run four services in place of the single `circuscad/circus` container.

| Service      | Image               | Role                                                                |
| ------------ | ------------------- | ------------------------------------------------------------------- |
| `mongo`      | `mongo:9.0`         | MongoDB with a single-member replica set (`rs0`)                    |
| `api`        | `circus-api`        | API server, CIRCUS RS and job scheduling                            |
| `job-runner` | `circus-job-runner` | Starts CAD containers on the Docker host                            |
| `web`        | `circus-web`        | Caddy serving the web UI and forwarding `/api` and `/rs` to the API |

Copy [compose.yaml](https://github.com/utrad-ical/circus/blob/master/compose.yaml) from the version you are installing to a new directory. Run the commands below there. Compose reads settings from `.env` in the same directory. Use a **new, empty** data directory and the same image tag for all three CIRCUS images.

```text title=".env"
CIRCUS_TAG=<version>
CIRCUS_DATA_DIR=/var/circus/data-v2
CIRCUS_HTTP_PORT=127.0.0.1:8080
```

Generate a shared secret for the API and the runner. The standard Compose file requires it even if you have no plug-ins. Keep this file private.

```shell-session
$ chmod 600 .env
$ printf 'CIRCUS_RUNNER_TOKEN=%s\n' "$(openssl rand -hex 32)" >> .env
$ docker compose config --quiet
```

During the alpha, sign in to `ghcr.io` with registry access and run `docker compose pull`, or build the images from source. Review the [configuration changes](#configuration-files), especially the time zone. This example serves HTTP on the host only. Set up HTTPS before allowing remote access. Leave MongoDB off the public network.

### Prepare CAD Plug-ins

Skip this step if you do not use CIRCUS CS. Existing registrations and results carry over, but each runner needs the original Docker images. Compare the registered `pluginId` with the image ID after `sha256:`. The same name and version can refer to different images.

```shell-session
$ docker exec circus mongosh --quiet circus-api --eval \
  'db.pluginDefinitions.find({type:"CAD"}).forEach(p => print(p.pluginName, p.version, p.pluginId))'
$ docker image inspect --format '{{.Id}}' example/cad:1.0.0
```

Copy [runner.example.yaml](https://github.com/utrad-ical/circus/blob/master/packages/circus-job-runner/runner.example.yaml) to `runner.yaml`, list the images and uncomment the `runner.yaml` mount under `job-runner` in `compose.yaml`.

```yaml title="runner.yaml"
id: local
workDir: /var/circus/runner
plugins:
  - image: example/cad:1.0.0
    timeout: 3000
    # gpus: [0]
```

Review timeouts (in seconds) and GPU assignments. The old `runConfiguration` settings are not copied to the runner. If you used `CAD+remote`, see [](#plug-in-compatibility).

## Moving the Database to MongoDB 9.0

<Note>

The procedure below relies on `mongodump` and `mongorestore` to migrate CIRCUS data directly from MongoDB 5.0 to 9.0. While we've confirmed this works for CIRCUS data, you may see a version mismatch warning during the restore. As MongoDB [does not officially support cross-version archive restores](https://www.mongodb.com/docs/database-tools/mongorestore/mongorestore-behavior-access-usage/), we recommend testing with a copy of your data first.

</Note>

<Steps>

### Back Up CIRCUS 1.x

Make sure the job queue is empty. Queued jobs are not migrated. Stop the API and job manager and leave MongoDB running for the dump.

```shell-session
$ umask 077
$ docker exec circus pm2 stop all
$ docker exec circus mongodump --db circus-api --gzip --archive > before-2.0.gz
```

After a successful dump, shut down the old server.

```shell-session
$ docker exec circus mongosh admin --eval 'db.shutdownServer()'
$ docker stop circus
```

Back up `dicom`, `labels`, `plugin-results` and `plugin-cache` and copy them to `/var/circus/data-v2` with their permissions. The dump does not include these files. Leave the old `mongodb` directory in place.

### Restore to MongoDB 9.0

Start MongoDB 9.0 and restore the dump. The `--wait` option waits for the replica set to become ready.

```shell-session
$ docker compose up -d --wait mongo
$ docker compose exec -T mongo mongorestore --gzip --archive < before-2.0.gz
```

### Migrate and Check the Data

Run `db migrate` before `db check`. Otherwise the checker reports errors for 1.x My Lists, search presets and CAD settings that the migration converts automatically.

```shell-session
$ docker compose run --rm api circus db migrate
$ docker compose run --rm api circus db check
```

Check the migration log for search presets that could not be converted. These are removed, but the log includes the original conditions so you can recreate them. Correct any invalid documents reported by `db check` before proceeding.

### Start CIRCUS 2.0

```shell-session
$ docker compose up -d
$ docker compose ps
```

Log in at `http://127.0.0.1:8080/` on the host. Open a series, a case with labels and an existing job result. If you use CAD, check [Administration] - [Job Runners] and run a test job.

</Steps>

Reconnect external clients to the new web endpoint.

## Compatibility Notes

### Removed Tools and Features

- **Job Manager.** Jobs start automatically when a runner is available. You no longer need to start the job manager from [Administration]. Check [Administration] - [Job Runners] for available plug-ins.
- **CAD registration.** The `/circus/cad_plugin_registration.sh` script and `register-cad-plugin` command have been removed. For a new plug-in, add the image to `runner.yaml`, restart the runner and register the image in [Administration] - [CAD Plug-ins]. Existing plug-ins do not need to be registered again.
- **Task List.** Imports and downloads now stream directly. Save any downloads you still need from 1.x before upgrading.

### Command-Line Tools

CIRCUS 2.0 introduces `circus-cli`, a new command-line client for the CIRCUS API. Users can run it on their own computers to import DICOM files, create and export cases, and submit jobs. In 1.x, the corresponding `circus` commands ran inside the server container.

Administrators continue to use `circus` in the API container. For example, run `docker compose exec api circus db check` while the server is running. Both tables abbreviate `node circus` in 1.x to `circus`.

| 1.x                                                 | 2.0                                                  |
| --------------------------------------------------- | ---------------------------------------------------- |
| `circus migrate`                                    | `circus db migrate`                                  |
| `circus db-check -t user -t group`                  | `circus db check user group`                         |
| `circus refresh-series-parameters --maxDate <date>` | `circus series refresh-parameters --max-date <date>` |
| `circus add-permanent-token <user>`                 | `circus token issue <user>`                          |
| `circus clear-token`                                | `circus token clear`                                 |
| `circus dump-dicom <file>`                          | `circus util dump-dicom <file>`                      |
| `circus generate-password-hash`                     | `circus util hash-password`                          |
| `circus ulid`                                       | `circus util ulid`                                   |

The following commands have moved to [`circus-cli`](/docs/users/circus-cli). Run `circus-cli auth login` with the API endpoint and a [permanent access token](/docs/users/access-token). The token determines the user and privileges, replacing the `--user` option. Files to import must be accessible on the computer running `circus-cli`.

| 1.x                                                | 2.0                                                       |
| -------------------------------------------------- | --------------------------------------------------------- |
| `circus import-series`                             | `circus-cli series import`                                |
| `circus register-case <project> <series> ...`      | `circus-cli case create --project <project> <series> ...` |
| `circus register-plugin-job <plugin> <series> ...` | `circus-cli job create --plugin <plugin> <series> ...`    |
| `circus export-case --out <dir>`                   | `circus-cli case export --outdir <dir>`                   |
| `circus export-case --type combined`               | `circus-cli case export --combined`                       |
| `circus export-case --continue`                    | `circus-cli case export --skip-on-error`                  |

Check scripts that use `export-case`. **`-c` now means `--combined`**. By default, [`case export`](/docs/users/circus-cli-reference#circus-cli-case-export) creates a folder per case in the current directory. To keep the 1.x layout of one `<case ID>.tar.gz` per case in `./case-exports`, use `--tgz --outdir ./case-exports`.

### Users and Permissions

Review [domain permissions](/docs/admin/privileges#domain-permissions) under "Administration" → "Permissions" → "By Domain" after migration.

- **Delete** is off for every group, including administrators. Grant it only where users need to delete series.
- Groups receive **Read** and **Write** for each domain they could access. Clear Write for groups that only need to view images.
- A group with the global download privilege receives **Download Volume** for its own domains. If users previously combined domain access from one group with download privileges from another, grant Download Volume where needed.

Under "By Project", grant **Moderate** to groups that need to create cases or change their series. This also allows case deletion. Groups with Write or Moderate receive **Edit** for annotations, revisions and tags. Write alone no longer allows case creation. The separate Add Series permission is gone.

In "Groups", review the global privileges. All existing groups receive **Issue Access Token** and **Publish My List**. Users without a group cannot issue their own tokens or make lists public. **Manage Users** is off for all groups.

Check that service accounts have **Login Enabled**. Turning it off suspends existing sessions and permanent tokens.

### Cases, Lists and Searches

- Run `circus db check clinicalCase` to find cases that span multiple domains. Users need Read for all of them, including those used in earlier revisions. They can still annotate these cases, but cannot change the series until you [move them into one domain](/docs/admin/admin-cli#circus-series-change-domain).
- Existing projects start with [Revision Status](/docs/admin/project-settings#revision-status) disabled and all label types allowed. Saved revisions and tags are unchanged. Searches still match `approved` values that the 1.x web UI assigned automatically.
- Sharing a My List gives access to its item IDs. Users still need permission to view the individual items.
- If you bookmarked a search, recreate it using the new [search conditions](/docs/users/search-conditions) and update the bookmark.

### Configuration Files

The 1.x Docker image assumed UTC+09:00 for DICOM timestamps without a UTC offset. CIRCUS 2.0 uses the time zone of the API process. To keep the old behavior, set the time zone in `compose.yaml`.

```yaml
services:
  api:
    environment:
      TZ: Asia/Tokyo
```

If you customized `circus.config.js`, mount it in the API container. The API no longer searches parent directories or accepts JSON or YAML configuration files.

```yaml
services:
  api:
    volumes:
      - ./circus.config.js:/var/circus/circus.config.js:ro
```

With the standard Compose file, remove any overrides that point to MongoDB or the image server on `localhost`. If you used a custom logger, configure log collection through Docker. Backing up the data directory alone no longer captures the server logs.

### Plug-in Compatibility

CAD plug-ins still read `/circus/in` and write `/circus/out`. Use the original Docker images. If you have any `CAD+remote` definitions, remove their IDs from the group privileges and remove the definitions on the restored copy. Jobs for those plug-ins will remain in the database but cannot be opened.

- CIRCUS now records both stdout and stderr. You can remove any redirection of stderr to stdout that you added for 1.x.
- If a custom display is missing, select the plug-in in [Administration] - [CAD Plug-ins], click "Refresh displays" and reload the result page. A runner must have the original image.
- Test custom displays with React 18. The web UI no longer supplies Bootstrap 3, styled-components or the old icon fonts. Bundle any styles your display needs.

### API Changes

Paths under `/api` are case-sensitive. For example, use `/api/mylists` in place of `/api/myLists`. If a browser application on another origin uses the API, set `apiServer.options.corsOrigin` to that origin.

| 1.x                                                          | 2.0                                                                                                          |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ |
| `POST /login`                                                | Use a permanent access token. Existing permanent tokens remain valid.                                        |
| `GET /api/admin/plugin-job-manager`                          | Check runners with `GET /api/admin/job-runners`. Remove calls to `PUT /api/admin/plugin-job-manager/switch`. |
| `/api/tasks/*`                                               | Removed. Read the response to the original request directly.                                                 |
| `POST /api/cases/export-mhd`                                 | `GET /api/cases/export-mhd?caseIds=…` returns the archive.                                                   |
| `POST /api/series/export-cs-volume`                          | `GET /api/series/export-cs-volume?series=<uid>[:<start>:<end>:<delta>],…` returns the archive.               |
| `POST /api/series/domain/:domain`                            | Returns `{ imported, skipped, errors }` with status 201 on success or 422 for a partial failure.             |
| `GET /api/admin/users` and `GET /api/admin/users/:userEmail` | The `myLists` field has been removed. Use `GET /api/mylists` as the user.                                    |

- Insufficient privileges return 403. For validation errors (400), replace `validationErrors[].instancePath` with `issues[].path`, an array such as `["domains", 0]`.
- `POST /api/plugin-jobs` requires `executePlugin`. It returns 422 if the input conditions fail or no runner provides the image.
- For `PATCH /api/plugin-jobs/:jobId`, a request to cancel a queued job returns 409 if the job has started and can still be stopped. Send `{"status":"cancelled","kill":true}` only if you intend to stop a running job.
- `DELETE /api/series/:seriesUid` returns 403 if the series is in a My List. Use `?force=1` to remove it from all users' lists when deleting it. Case and job references still prevent deletion.
- `GET /api/admin/plugins` requires `manageServer`. Omit `pluginId`, `type` and `runConfiguration` when updating a plug-in.
- When updating a group, replace `writeProjects` with `editProjects` and remove `addSeriesProjects`. Include Read for every domain, project or plug-in for which you grant other permissions. Domain Delete requires Write and project Moderate requires Edit.
- For `POST /api/cases/:caseId/revision`, omit `status` or send `null` when Revision Status is disabled. A string returns 400. When enabled, omit it for `draft` or send a status enabled for the project.

### Browsers and CIRCUS RS

The web UI requires Chrome or Edge 147, Firefox 147, or Safari 26 or later.

If you embed CIRCUS RS in your application, replace the Dynamic and Hybrid MPR sources with `WebGlRawVolumeMprImageSource` or `RawVolumeMprImageSource`. For `VoxelCloud`, use `importVolume()` and `exportVolume()` in place of direct access to `volume` and `origin`. The saved data format is unchanged.

### Existing Images and Exports

#### Voxel Size

Check series with [non-square pixels](https://github.com/utrad-ical/circus/issues/568) and [partial volumes with missing slice spacing](https://github.com/utrad-ical/circus/issues/567). In 1.x, the x and y spacings could be swapped, or the viewer and export could use different z spacings.

For affected series, refresh the stored parameters and review the labels in Case Detail. Voxel labels stay aligned. Labels stored in millimeters may need repositioning. Repeat measurements or CAD jobs that used an incorrect voxel size.

```shell-session
$ docker compose run --rm api circus series refresh-parameters
```

#### MHD Exports

- Re-export [partial volumes](https://github.com/utrad-ical/circus/issues/421) that start after the first image or run in reverse. The exported image and label files could be out of alignment in 1.x. The stored case is unaffected.
- For combined exports, read `ElementType` from the MHD header. If a voxel label's number in the label list exceeds 255, the file uses `MET_USHORT` instead of `MET_UCHAR`. Re-export affected files.

#### DICOM Dates

CIRCUS 1.x [misread Timezone Offset From UTC (0008,0201)](https://github.com/utrad-ical/circus/issues/424). For example, it interpreted `+0900` as UTC. Check the saved dates of series with this tag. Neither upgrading nor reimporting the series corrects them.
