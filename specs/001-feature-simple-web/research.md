# Research: Simple Web Task Manager

## Drag-and-Drop Accessibility
- Use a library like dnd-kit for accessible drag-and-drop in React.
- Ensure all drag-and-drop actions are keyboard accessible (tab, space/enter to pick up/drop).
- Provide clear focus indicators and ARIA attributes for draggable and droppable elements.
- Test with mouse, keyboard, and touch devices.

## shadcn/ui + Tailwind + Vite
- shadcn/ui is designed to work with Tailwind and Vite out of the box.
- Follow shadcn/ui docs for component setup and customization.
- Use Tailwind for layout, spacing, and responsive design.

## Local Storage Patterns
- Use browser localStorage for persisting tasks between sessions.
- Serialize board state (columns, tasks) as JSON.
- On app load, hydrate state from localStorage if present.

## Accessibility Guidelines
- All interactive elements must be reachable by keyboard (tab order).
- Use semantic HTML and ARIA roles for lists, buttons, and dialogs.
- Ensure color contrast and font sizes meet WCAG 2.1 AA.
- Test with screen readers and touch devices.

## References
- https://www.w3.org/WAI/standards-guidelines/wcag/
- https://www.dndkit.com/
- https://ui.shadcn.com/docs/installation/tailwind
