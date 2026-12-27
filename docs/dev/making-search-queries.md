---
title: Making Search Queries
---

[Series](/docs/dev/api-reference#get-series), [cases](/docs/dev/api-reference#get-cases) and [CAD jobs](/docs/dev/api-reference#get-plugin-jobs) share the same search parameters. They also work when searching within a list.

## Query Parameters

Pass `filter` and `sort` as URL-encoded JSON. The [web UI and CLI search syntax](/docs/users/search-conditions) is converted to these parameters before the request is sent.

- `filter` selects matching records. Use MongoDB Extended JSON for dates.
- `sort` maps up to five fields to `1` (ascending) or `-1` (descending). For example, `{"projectId": -1}` sorts cases by project ID in descending order.
- `page` starts at 1. The default page size is 20. Set `limit` to request up to 200 items per page.

## Forming Filters

The following filter selects cases of male patients aged 50 or older, created from January 10 through February 20, 2023 (UTC). The dates refer to case creation.

```json title="filter before URL encoding"
{
  "$and": [
    { "patientInfo.age": { "$gte": 50 } },
    { "patientInfo.sex": "M" },
    { "createdAt": { "$gte": { "$date": "2023-01-10T00:00:00.000Z" } } },
    { "createdAt": { "$lt": { "$date": "2023-02-21T00:00:00.000Z" } } }
  ]
}
```

A field can match a value directly or use one of the following operators.

| Operators                    | Meaning                                                        |
| ---------------------------- | -------------------------------------------------------------- |
| `$gt`, `$gte`, `$lt`, `$lte` | Greater than, at least, less than or at most                   |
| `$ne`                        | Different from the specified value                             |
| `$in`, `$all`                | Match any or all of the supplied values                        |
| `$and`, `$or`, `$nor`        | Combine filters and require all, at least one or none to match |

## Available Filter Keys

All three searches accept `createdAt` and `updatedAt`. The following fields depend on the search target.

| Target   | Additional fields                                                                              |
| -------- | ---------------------------------------------------------------------------------------------- |
| Series   | `seriesUid`, `studyUid`, `modality`, `seriesDescription`, `seriesDate`, `domain`               |
| Cases    | `caseId`, `projectId`, `tags`, `revisions.series.seriesUid`                                    |
| CAD jobs | `jobId`, `pluginId`, `status`, `finishedAt`, `seriesUid`, `studyUid`, `seriesDate`, `modality` |

With the [`personalInfoView` privilege](/docs/admin/privileges#patient-information), you can also filter on `patientInfo.patientId`, `patientInfo.patientName`, `patientInfo.age` and `patientInfo.sex`.
