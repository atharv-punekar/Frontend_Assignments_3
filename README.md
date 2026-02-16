# Vanilla TypeScript Notes SPA

## Assignment Overview

This project is a Single Page Application (SPA) built using **Vanilla TypeScript** and the **Vite build tool**.
The goal of this assignment was to implement a notes management system without using any frontend frameworks, while demonstrating understanding of:

* Component-based architecture
* Props and state management
* Client-side routing
* In-memory data handling (with optional localStorage persistence)
* TypeScript compilation and production build process

---

## Implemented Functionality

### 1. Home / Index View (`/`)

* Displays list of all notes (Title + Timestamp)
* Notes are sorted by newest first
* Each note is clickable and navigates to detail view
* Shows empty state when no notes exist

### 2. Create Note View (`/create`)

* Form to create a new note (Title + Content)
* Form validation using required fields
* On submit:

  * Note is added to store
  * Automatically saved to localStorage
  * Navigates back to Home view

### 3. Note Detail View (`/note/:id`)

* Displays full note content
* Shows formatted creation timestamp
* Provides Edit and Delete options

### 4. Edit Note View (`/edit/:id`)

* Prefills form with existing note data
* Updates note in store
* Redirects back to detail page after update

---

## Routing

Client-side routing is implemented using:

* `history.pushState()`
* `popstate` event listener
* Custom route matching logic
* Dynamic routes (`/note/:id`, `/edit/:id`)

Navigation does not cause full page reload.

---

## Component Architecture

A custom abstract `Component` base class was implemented to simulate a lightweight framework structure.

Each component:

* Implements `renderHTML()`
* Uses `postRender()` for event binding
* Is mounted dynamically by the router

Components include:

* `NoteListComponent`
* `NoteItemComponent`
* `CreateNoteComponent`
* `NoteDetailComponent`

---

## State Management

A centralized `Store` class handles:

* Adding notes
* Updating notes
* Deleting notes
* Fetching notes
* Sorting notes by timestamp
* localStorage persistence

The store implements a simple **Observer pattern** using `subscribe()` and `notify()` to trigger UI re-renders automatically when data changes.

---

## Data Model

The `Note` interface ensures strong typing:

```
interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: number;
}
```

TypeScript utility types used:

* `Omit<>`
* `Partial<>`

---

## Build & Tooling

* Vite development server for live reload
* TypeScript compilation to JavaScript
* Production build using `npm run build`
* Modular folder structure for scalability

---

## Project Structure

```
src/
  components/
  models/
  services/
  main.ts
  style.css
index.html
```

---

## How to Run

Install dependencies:

```
npm install
```

Run development server:

```
npm run dev
```

If you want, I can also refine this further to match exactly the wording of your assignment question so the evaluator can directly map requirements to implementation.
