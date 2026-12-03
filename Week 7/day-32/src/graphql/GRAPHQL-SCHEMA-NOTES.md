# GraphQL Schema Notes

- `Query` reads data; `Mutation` changes data.
- `tasks` returns a `TaskPage`, which contains `items` and `total`.
- `Task` fields include `id`, `title`, `priority`, `status`, and `ownerId`.
- `Task` does not have a `description` field.
- `Priority` values: `LOW`, `NORMAL`, `HIGH`.
- `TaskStatus` values: `OPEN`, `IN_PROGRESS`, `DONE`.
- `TaskInput` requires a title; priority defaults to `NORMAL`.
- Task titles must be trimmed and 5–80 characters long.
- The task list limit must be between 1 and 50; offset must be nonnegative.
- `!` means non-null. For example, `Int!` must be an integer and cannot be null.
- A nullable field may return `null`.