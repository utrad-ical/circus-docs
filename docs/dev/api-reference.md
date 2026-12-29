---
title: API Reference
---

import { apiVersion } from '../../src/utils/apiData.ts';

This reference was generated automatically from {apiVersion ? <>the public API definitions in <strong>CIRCUS {apiVersion}</strong></> : 'a local copy of the CIRCUS API definitions'}.

See [](/docs/dev/api-intro) for authentication and [](/docs/dev/making-search-queries) for filters and sorting.

Replace path parameters such as `:caseId` with actual values. Open an endpoint to see its permissions, request parameters and successful response.

<ApiReference>

<ApiExample route="POST /cases">

```json title="Example request body"
{
  "projectId": "f0vv160g9b87k741qymsrq76qf",
  "series": [
    {
      "seriesUid": "1.2.840.10008.12345.6789.1",
      "partialVolumeDescriptor": { "start": 1, "end": 100, "delta": 1 }
    }
  ],
  "tags": ["Follow-up"]
}
```

```json title="Example response"
{ "caseId": "01gktktrqh63mdyfjpzzqey36n" }
```

</ApiExample>

<ApiExample route="POST /cases/:caseId/revision">

This example uses a project that allows voxel labels and has **Review** enabled. First upload the mask with [PUT /api/blob/:hash](#put-blob-hash). Use its hash in `voxels`.

```json title="Example request body"
{
  "description": "Add a voxel label",
  "attributes": {},
  "status": "review",
  "series": [
    {
      "seriesUid": "1.2.840.10008.12345.6789.1",
      "partialVolumeDescriptor": { "start": 1, "end": 100, "delta": 1 },
      "labels": [
        {
          "name": "Voxels",
          "type": "voxel",
          "data": {
            "voxels": "7c9718fd6a128ade0906dc1da03754bf287bdbb8",
            "origin": [134, 189, 31],
            "size": [177, 133, 1],
            "alpha": 1,
            "color": "#ff0000"
          },
          "attributes": {}
        }
      ]
    }
  ]
}
```

</ApiExample>

<ApiExample route="PATCH /cases/tags">

```json title="Example request body"
{
  "operation": "add",
  "caseIds": ["01gktktrqh63mdyfjpzzqey36n"],
  "tags": ["Teaching"]
}
```

</ApiExample>

<ApiExample route="POST /mylists">

```json title="Example request body"
{
  "name": "Cases for review",
  "resourceType": "clinicalCases",
  "public": false
}
```

</ApiExample>

<ApiExample route="PATCH /mylists/:myListId/items">

```json title="Example request body"
{
  "operation": "add",
  "resourceIds": ["01gktktrqh63mdyfjpzzqey36n"]
}
```

```json title="Example response"
{ "changedCount": 1 }
```

</ApiExample>

<ApiExample route="POST /admin/onetime-urls">

```json title="Example request body"
{ "user": "user1@example.com" }
```

</ApiExample>

</ApiReference>
