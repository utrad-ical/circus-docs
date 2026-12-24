---
title: Permanent Access Tokens
---

A **permanent access token** lets a program use the CIRCUS API on behalf of a user. It stays valid after the user logs out of the web UI. For ordinary work in the browser, you only need to log in.

## When to Use a Token

- **CIRCUS CLI** — Run `circus-cli auth login` on your computer. Enter the API endpoint (for example, `https://circus.example.org/api/`) and paste the token when prompted. The CLI saves the connection so you can import images, export cases or submit CAD jobs without logging in each time.
- **DICOM Storage Server** — The server uses a token to forward images from a scanner or PACS to CIRCUS. In the [Compose example](/docs/admin/importing-dicom#dicom-storage-server-optional), set `DICOM_IMPORT_TOKEN` in `.env`. The token owner needs access to the destination domain.
- **Scripts and applications** — To search for series or retrieve job results from your own program, send the token in the HTTP `Authorization` header as `Bearer <token>`. See the [API examples](/docs/dev/api-intro#basic-examples).

<Warning>

Anyone with the token can use the API with the owner's current permissions. For a service such as the DICOM Storage Server, use an account with only the permissions it needs. Keep the token private.

</Warning>

## Creating a Token

Create a separate token for each application or computer. This lets you remove one without interrupting the others.

### Via Web UI

1. Log in as the user who will own the token. Select "Access Tokens" from the "Tool" menu.
1. Under "Add new token", enter a description that identifies where you will use it. Click "Create".

   ![Creating a token for the DICOM Storage Server alongside an existing token for circus-cli.](./add-new-token.png)

1. Click the copy button next to the new token and save it securely. Once you leave or reload the page, you can still see the description and creation date, but you cannot display the token again.

   ![The newly created token and its copy button. The value shown here is an example.](./token-created.png)

### Via Admin CLI

A server administrator can also issue a token for an existing user. For example, to issue a token for a user with the login ID `dicom-import`, run the following command in the folder containing `compose.yaml`.

```bash
docker compose exec api circus token issue dicom-import -d "DICOM Storage Server"
```

You can specify the user's email address in place of the login ID. The command prints the token in the terminal.

## Removing a Token

In "Tool" → "Access Tokens", find the token by its description, click "Remove" and confirm. Applications using that token will lose access. If you suspect a token has been exposed, remove it immediately.

Running `circus-cli auth logout` only deletes the saved connection on that computer. To revoke the token itself, use "Remove" in CIRCUS.
