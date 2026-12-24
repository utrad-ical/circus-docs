---
title: Customization
---

You can customize the CIRCUS API by mounting a file named `circus.config.js` in the `api` container. The standard installation works without this file. CIRCUS merges your settings with the defaults, so you only need to specify what you want to change.

## Using a Configuration File

<Steps>

### Create circus.config.js

Create `circus.config.js` in the same folder as `compose.yaml`. For example, the following setting raises the upload limit from 200 MiB to 512 MiB per DICOM file. When you upload an archive, the limit applies to each file inside it.

```js title="circus.config.js"
export default {
  apiServer: {
    options: {
      uploadFileSizeMaxBytes: 512 * 1024 * 1024
    }
  }
};
```

### Mount the File

In `compose.yaml`, find `volumes` under `api` and uncomment the highlighted line. Keep the existing mounts.

```yaml title="compose.yaml (excerpt)" {6}
services:
  api:
    volumes:
      - ${CIRCUS_DATA_DIR:-/var/circus/data}:/var/circus/data
      - /var/run/docker.sock:/var/run/docker.sock
      - ./circus.config.js:/var/circus/circus.config.js:ro
```

The API and the [](/docs/admin/admin-cli) read the file at `/var/circus/circus.config.js`. The `:ro` suffix makes the file read-only inside the container.

### Apply the Settings

Run the following command in the installation folder. It recreates only the API container and briefly interrupts access to CIRCUS. Repeat this step after editing the file.

```bash
docker compose up -d --no-deps --force-recreate api
```

</Steps>

## Common Settings

Each top-level key names a service. For example, to change the log level as well as the upload limit, add `apiLogger` alongside `apiServer` in the same file.

```js title="circus.config.js" {5-7}
export default {
  apiServer: {
    options: { uploadFileSizeMaxBytes: 512 * 1024 * 1024 }
  },
  apiLogger: {
    options: { level: 'warn' }
  }
};
```

| Setting                               | Purpose                                                                                                                          |
| ------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `apiLogger.options.level`             | Set the minimum log level for the API and the embedded image server. See [](/docs/admin/post-installation#logs) for log storage. |
| `dicomImporter.options.compression`   | Keep incoming files as received (`'pass'`, the default) or apply lossless JPEG compression (`'compress'`) on import.             |
| `dicomFileRepository.options.dataDir` | Choose where the API reads and writes DICOM files.                                                                               |
| `database.options.mongoUrl`           | Connect to another MongoDB replica set. Include the database name in the connection string.                                      |
| `jobManager.options.runners`          | Specify the runners the API can use. See [](/docs/admin/job-runners#adding-a-remote-runner) for an example.                      |

Paths in `circus.config.js` refer to locations inside the API container. To choose the host directory for all CIRCUS data, set `CIRCUS_DATA_DIR` in `.env` as described in [](/docs/admin/installation#configure-circus). Changing a path does not move existing files.

## Custom Authentication and Storage

If your site has its own authentication or DICOM storage module, mount it in the API container as well. Set `authProvider.type` or `dicomFileRepository.type` to the module's absolute path inside the container. The module must implement the corresponding CIRCUS service interface.
