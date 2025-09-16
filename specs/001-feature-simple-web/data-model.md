# Data Model: Simple Web Task Manager

## Entities

### Task
- id: string (unique)
- title: string (max 200 chars, required)
- deadline: ISO date string (must be in the future)
- description: string (optional)
- column: enum ("tasks", "meetings", "backburner")

### Board
- columns: array of { id: string, name: string, taskIds: string[] }
- tasks: map of { [taskId]: Task }

## Relationships
- Each task belongs to one column.
- Columns contain ordered lists of task IDs.

## Storage
- All board data is stored in browser localStorage as a single JSON object.
