# Product

## Overview

A simple todo web app built to compare the Kiro spec-driven development (SDD) workflow against GitHub Spec-Kit. The app is intentionally minimal so the two tools can be evaluated on a level playing field.

## Goals

- Demonstrate the full Kiro SDD workflow: requirements → design → tasks → implementation.
- Produce an app that is functionally equivalent to the companion Spec-Kit todo app.
- Keep scope small enough that differences in tooling, not feature complexity, are the focus of the comparison.

## Features

- Add a new todo item.
- Mark a todo item as complete / incomplete.
- Delete a todo item.
- Filter todos by status: All, Active, Completed.
- Persist todos across page reloads using localStorage.
- Display the count of remaining active items.

## Out of Scope

- User accounts or authentication.
- Backend or server-side logic.
- External databases or APIs.
- Collaboration or multi-user features.
- Mobile-native or PWA packaging.

## Success Criteria

The app works fully in a modern browser with no server required. A user can add, complete, and delete todos, and their data survives a page refresh.
