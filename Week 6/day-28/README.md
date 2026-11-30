# Day 28 — Reusable Tailwind Forms and Tables

## Objective
Build reusable Tailwind CSS components and a responsive, accessible task table.

## Components Created
- Input: reusable labeled input with validation errors.
- Button: reusable button with variants and disabled state.
- Alert: reusable success, error, and info messages.
- TaskForm: controlled form with title validation (5–80 characters).
- TaskTable: responsive table with long-title wrapping.

## Accessibility and Responsive Checks
- [x] Labels are associated with inputs.
- [x] Validation errors use aria-describedby.
- [x] Invalid inputs use aria-invalid.
- [x] Keyboard focus indicators are visible.
- [x] Submit button is disabled for invalid titles.
- [x] Success messages use role="alert".
- [x] Table supports horizontal scrolling on small screens.
- [x] Long task titles wrap instead of overflowing.

## Acceptance Check
Labels and errors remain readable, and every control is keyboard accessible.