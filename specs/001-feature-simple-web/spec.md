# Feature Specification: Simple Web Task Manager

**Feature Branch**: `001-feature-simple-web`  
**Created**: September 16, 2025  
**Status**: Draft  
**Input**: User description: "simple web app running on localhost, task manager app with three columns: tasks, meetings, backburner. User can add, edit, remove, move tasks between columns. Each task has title, deadline, description."

## Execution Flow (main)
```
1. Parse user description from Input
	→ If empty: ERROR "No feature description provided"
2. Extract key concepts from description
	→ Identify: actors, actions, data, constraints
3. For each unclear aspect:
	→ Mark with [NEEDS CLARIFICATION: specific question]
4. Fill User Scenarios & Testing section
	→ If no clear user flow: ERROR "Cannot determine user scenarios"
5. Generate Functional Requirements
	→ Each requirement must be testable
	→ Mark ambiguous requirements
6. Identify Key Entities (if data involved)
7. Run Review Checklist
	→ If any [NEEDS CLARIFICATION]: WARN "Spec has uncertainties"
	→ If implementation details found: ERROR "Remove tech details"
8. Return: SUCCESS (spec ready for planning)
```

---

## User Scenarios & Testing

### Primary User Story
A user opens the web app on their local machine. They see three columns: Tasks, Meetings, and Backburner. The user can add a new task to any column, specifying a title, deadline, and description. The user can edit or remove any task. The user can drag or move tasks between columns as priorities change.

### Acceptance Scenarios
1. **Given** the app is open, **When** the user adds a new task with title, deadline, and description to the Tasks column, **Then** the task appears in the Tasks column with the correct details.
2. **Given** a task exists in the Meetings column, **When** the user edits the task's title, deadline, or description, **Then** the changes are reflected immediately.
3. **Given** a task exists in any column, **When** the user removes the task, **Then** the task disappears from the column.
4. **Given** a task exists in the Backburner column, **When** the user moves it to the Tasks column, **Then** the task appears in the Tasks column and is removed from Backburner.

### Edge Cases
- What happens if the user tries to add a task without a title? Tasks must have a title.
- How does the system handle duplicate task titles? Same as on desktop. Standard drag-and-drop behaviour.
- What if the deadline is in the past? All deadlines myst be in the future
- How does the system handle very long descriptions? Title limit 200 characters

## Requirements

### Functional Requirements
- **FR-001**: System MUST allow users to add a new task to any of the three columns (Tasks, Meetings, Backburner) with a title, deadline, and description.
- **FR-002**: System MUST allow users to edit the title, deadline, or description of any task.
- **FR-003**: System MUST allow users to remove any task from any column.
- **FR-004**: System MUST allow users to move tasks between columns.
- **FR-005**: System MUST display all tasks in their respective columns with their title, deadline, and description visible.
- **FR-006**: System MUST prevent adding a task without a title. Tasks must have a title.
- **FR-007**: System MUST prevent setting a deadline in the past. All deadlines must be in the future.
- **FR-008**: System MUST support tasks with long descriptions without breaking layout.

### Key Entities
- **Task**: Represents a single item in the task manager. Attributes: title (string), deadline (date), description (string), column (enum: Tasks, Meetings, Backburner)

---

## Review & Acceptance Checklist

### Content Quality
- [x] No implementation details (languages, frameworks, APIs)
- [x] Focused on user value and business needs
- [x] Written for non-technical stakeholders
- [x] All mandatory sections completed

### Requirement Completeness
- [x] No [NEEDS CLARIFICATION] markers remain
- [x] Requirements are testable and unambiguous  
- [x] Success criteria are measurable
- [x] Scope is clearly bounded
- [x] Dependencies and assumptions identified

---

## Execution Status

- [x] User description parsed
- [x] Key concepts extracted
- [x] Ambiguities marked
- [x] User scenarios defined
- [x] Requirements generated
- [x] Entities identified
- [x] Review checklist passed
