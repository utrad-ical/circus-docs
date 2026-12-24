---
title: Managing Groups, Users and Permissions
sidebar_label: Groups, Users and Permissions
---

Use "Groups" to choose which images a group can access, "Permissions" to grant access to projects and plug-ins, and "Users" to assign people to groups. All three screens are in the "Administration" menu.

## Giving a Reader Access to a Study

In this example, Alex needs to view cases and CAD results for a lung nodule study. The images are in the `study-a` domain.

<Steps>

### Create a Group

In "Groups", click "Create new". Name the group `Study A readers`, select `study-a` under "Accessible Domains" and click "Save". This example needs no global privileges.

![Study A readers with the study-a domain selected.](./groups.png)

### Grant Read Access

Click "Edit permissions" next to the new group. In the "By Group" tab, select "Read" for both Lung Nodule Study and Lung Nodule Detector. Review the highlighted changes and click "Save".

![The two Read permissions selected for Study A readers. Write and Execute remain unchecked.](./permissions.png)

### Add a User

In "Users", click "Create new". Enter Alex's email address, login name, description and password. Select "Study A readers" under "Groups" and click "Save". The email address is the user's permanent ID and cannot be changed later.

![Creating Alex's account with membership in Study A readers.](./create-new-user.png)

For an existing user, click their row and update "Groups". Leave "Password" blank to keep the current password.

</Steps>

## Changing Permissions

The three tabs in "Permissions" show the same settings from different perspectives.

- **By Group** shows all projects and plug-ins for one group.
- **By Project** shows all groups for one project.
- **By Plug-in** shows all groups for one plug-in version. Use "Copy from" to replace its permissions with those of another plug-in version across all groups.

Use the + and − buttons to grant or clear a whole row or column. Selecting a permission also selects Read. Clearing Read clears the entire row. Click "Reset" to discard pending changes or "Save" to apply them.

See [](/docs/admin/privileges) for a list of permissions.
