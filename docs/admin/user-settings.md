---
title: Managing Groups, Users and Permissions
sidebar_label: Groups, Users and Permissions
---

Under "Administration", use **Groups** to set global privileges, **Permissions** to grant access to domains, projects and CAD plug-ins, and **Users** to assign people to groups.

## Giving a Reader Access to a Study

Alex needs to review cases and CAD results for a lung nodule study. The images are in the `study-a` domain.

<Steps>

### Create a Group

In "Groups", click "Create new" and enter `Study A readers`. Clear "Issue Access Token" and "Publish My List" for this example. Alex needs neither privilege to review the study in the browser. Click "Save".

![Creating Study A readers with no global privileges selected.](./groups.webp)

### Grant Read Access

Click "Permissions" next to the new group. In "By Group", select **Read** for the `study-a` domain, the Lung Nodule Study project and the Lung Nodule Detector plug-in. Review the three highlighted changes and click "Save".

![Three Read permissions selected for Study A readers. Write and Execute remain unchecked.](./permissions.webp)

### Add a User

In "Users", click "Create new". Enter Alex's email address, login name, description and password. Select "Study A readers" under "Groups" and click "Save". The email address is the user's permanent ID and cannot be changed later.

![Creating Alex's account with membership in Study A readers.](./create-new-user.webp)

For an existing user, click their row. Leave "Password" blank to keep the current password. Check their other groups too, as each membership can grant additional permissions.

</Steps>

## Changing Permissions

The four tabs in "Permissions" show the same settings from different perspectives.

- **By Group** shows all domains, projects and plug-ins for one group.
- **By Domain** shows which groups can view, import, download or delete images in a domain.
- **By Project** shows all groups for one project.
- **By Plug-in** shows all groups for one plug-in version. Use "Copy from" to replace its permissions with those of another version across all groups.

Use the + and − buttons to grant or clear a whole row or column. Selecting a permission selects its prerequisites. Clearing Read clears the entire row. Click "Reset" to discard changes or "Save" to apply them.

See [](/docs/admin/privileges) for a list of permissions.

## Delegating User Management

To delegate account management, give a staff group **Manage Users**. This opens only the "Users" screen in Administration. Staff can create and edit accounts and change membership in existing groups. They do not have to belong to the same groups as the users they manage.

The three administrative privileges appear in red in "Groups" (Manage Server, Manage Users and Issue Onetime URL). Only a server administrator can edit accounts with any of these privileges or assign people to groups that grant them. Creating groups and changing permissions also require **Manage Server**.

## Disabling an Account

In "Users", turn off **Login Enabled** and click "Save". This suspends new logins, existing sessions and API tokens, including tokens used by services such as the DICOM Storage Server. Re-enabling the account lets unexpired sessions and tokens work again.
