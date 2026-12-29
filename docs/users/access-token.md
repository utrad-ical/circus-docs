---
title: Permanent Access Tokens
---

A **permanent access token** lets [CIRCUS CLI](/docs/users/circus-cli) or a [script](/docs/dev/api-intro) use CIRCUS on your behalf. You do not need a token to work in the browser.

<Warning>

Keep your token private. Anyone who has it can use CIRCUS with your permissions, even after you log out.

</Warning>

## Creating a Token

Use a separate token for each application or computer so you can remove one without affecting the others. You can have up to 10 permanent tokens.

<Note>

You need permission to create an access token. If you do not see "Add new token", ask your administrator to issue a token for you.

</Note>

1. Open "Tool" → "Access Tokens".
1. Enter a description such as `circus-cli on my laptop` and click "Create".

   ![The description field and Create button under Add new token.](./add-new-token.webp)

1. Click the copy button and save the token securely. Once you leave or reload the page, you cannot display the token again.

   ![A newly created token with the copy button next to the example value.](./token-created.webp)

## Removing a Token

In "Tool" → "Access Tokens", find the token by its description, click "Remove" and confirm. Applications using that token will lose access. If you suspect a token has been exposed, remove it immediately.

Running `circus-cli auth logout` only deletes the saved connection on that computer. To revoke the token itself, use "Remove" in CIRCUS.
