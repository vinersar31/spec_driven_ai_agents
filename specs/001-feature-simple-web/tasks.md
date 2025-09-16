# Tasks: Simple Web Task Manager

**Input**: Design documents from `/specs/001-feature-simple-web/`
**Prerequisites**: plan.md (required), research.md, data-model.md, contracts/

## Execution Flow (main)
```
1. Load plan.md from feature directory
2. Load optional design documents: data-model.md, contracts/, research.md, quickstart.md
3. Generate tasks by category: Setup, Tests, Core, Integration, Polish
4. Apply task rules: [P] for parallel, sequential for same file
5. Number tasks sequentially (T001, T002...)
6. Generate dependency graph
7. Create parallel execution examples
8. Validate task completeness
9. Return: SUCCESS (tasks ready for execution)
```

## Phase 3.1: Setup
- [ ] T001 Create `frontend/` project structure per plan.md
- [ ] T002 Initialize Vite + React + TypeScript project in `frontend/`
- [ ] T003 [P] Install and configure Tailwind CSS, shadcn/ui, dnd-kit in `frontend/`
- [ ] T004 [P] Configure linting and formatting tools (ESLint, Prettier) in `frontend/`

## Phase 3.2: Tests First (TDD)
- [ ] T005 [P] Write unit tests for Task entity in `frontend/src/models/task.test.ts`
- [ ] T006 [P] Write integration tests for board state and column logic in `frontend/src/models/board.test.ts`
- [ ] T007 [P] Write accessibility tests for drag-and-drop in `frontend/src/components/Board.test.tsx`
- [ ] T008 [P] Write quickstart smoke test in `frontend/tests/quickstart.test.ts`

## Phase 3.3: Core Implementation
- [ ] T009 [P] Implement Task model in `frontend/src/models/task.ts`
- [ ] T010 [P] Implement Board model and state logic in `frontend/src/models/board.ts`
- [ ] T011 [P] Implement columns (Tasks, Meetings, Backburner) in `frontend/src/models/columns.ts`
- [ ] T012 Implement TaskCard component in `frontend/src/components/TaskCard.tsx`
- [ ] T013 Implement Board and Column components in `frontend/src/components/Board.tsx` and `frontend/src/components/Column.tsx`
- [ ] T014 Implement drag-and-drop logic with dnd-kit in `frontend/src/components/Board.tsx`
- [ ] T015 Implement localStorage persistence in `frontend/src/services/storage.ts`

## Phase 3.4: Integration
- [ ] T016 Integrate shadcn/ui components for dialogs, buttons, and forms in `frontend/src/components/`
- [ ] T017 Integrate accessibility features (ARIA, keyboard, touch) in all interactive components
- [ ] T018 Integrate Tailwind for responsive and accessible layout in all components

## Phase 3.5: Polish
- [ ] T019 [P] Add unit tests for all new components in `frontend/src/components/*.test.tsx`
- [ ] T020 [P] Add performance and usability tests in `frontend/tests/performance.test.ts`
- [ ] T021 [P] Update and polish documentation in `specs/001-feature-simple-web/quickstart.md`
- [ ] T022 [P] Manual accessibility and device testing (mouse, keyboard, touch)

## Dependencies
- Setup (T001-T004) before everything
- Tests (T005-T008) before implementation (T009-T015)
- Models (T009-T011) before components (T012-T014)
- Core before integration (T016-T018)
- Everything before polish (T019-T022)

## Parallel Example
```
# Launch T003, T004 together (setup):
Task: "Install and configure Tailwind CSS, shadcn/ui, dnd-kit in frontend/"
Task: "Configure linting and formatting tools (ESLint, Prettier) in frontend/"

# Launch T005-T008 together (tests):
Task: "Write unit tests for Task entity in frontend/src/models/task.test.ts"
Task: "Write integration tests for board state and column logic in frontend/src/models/board.test.ts"
Task: "Write accessibility tests for drag-and-drop in frontend/src/components/Board.test.tsx"
Task: "Write quickstart smoke test in frontend/tests/quickstart.test.ts"

# Launch T019-T022 together (polish):
Task: "Add unit tests for all new components in frontend/src/components/*.test.tsx"
Task: "Add performance and usability tests in frontend/tests/performance.test.ts"
Task: "Update and polish documentation in specs/001-feature-simple-web/quickstart.md"
Task: "Manual accessibility and device testing (mouse, keyboard, touch)"
```

## Validation Checklist
- [x] All entities have model tasks
- [x] All tests come before implementation
- [x] Parallel tasks truly independent
- [x] Each task specifies exact file path
- [x] No task modifies same file as another [P] task
