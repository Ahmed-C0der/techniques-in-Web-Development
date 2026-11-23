# Building Interactive Apps — Next.js

**Reference:** https://nextjs.org/docs/app/guides/interactive-apps

**Status:** In Progress

**Completed:** 2 Steps

---

# 1. Learning Progress

| Step | Topic | Status |
|---|---|---|
| 01 | Taskboard Architecture | Completed |
| 02 | Server Components and Server Functions | Completed |
| 03 | To be added | Not Started |
| 04 | To be added | Not Started |
| 05 | To be added | Not Started |

---

# 2. Study Notes

## Step 01 — Taskboard Architecture

### 1.1 Overview

The application is organized by features instead of putting everything inside the `app` directory.

### 1.2 Project Structure

```text
src/
├── app/
│   └── tasks/
│       └── [id]/
│           └── page.tsx
│
├── features/
│   └── task/
│       ├── components/
│       ├── queries/
│       └── task-actions.ts
│
└── components/
    └── ui/
```

### 1.3 Responsibilities

- `app/`: Defines routes and composes page components.
- `features/task/components/`: Contains task-related UI.
- `features/task/queries/`: Contains database read operations.
- `features/task/task-actions.ts`: Contains Server Functions that mutate data.
- `components/ui/`: Contains reusable UI components.

### 1.4 Main Idea

Organize code by feature instead of putting everything inside the `app` directory.

### 1.5 My Notes & Questions

- 
- 
- 

---

## Step 02 — Server Components and Server Functions

### 2.1 Server Components

Used to fetch and display data on the server.

**Example:**

```tsx
export async function TaskDetails({ id }) {
  const task = await prisma.task.findUnique({
    where: { id },
  })

  return <div>{task.title}</div>
}
```

### 2.2 Server Functions

Used to perform server-side operations, such as creating, updating, or deleting data.

**Example:**

```tsx
"use server"

export async function updateTask(id: string) {
  await prisma.task.update({
    where: { id },
    data: { title: "Updated task" },
  })
}
```

### 2.3 Client Components and Server Functions

Client Components can call Server Functions to mutate data without directly accessing the database.

### 2.4 My Notes & Questions

- 
- 
- 

### 2.5 Practical Examples

```tsx
// Add your own examples here
```

---

# 3. Upcoming Steps — Article Notes

> Add notes here only after studying each step. Keep the same structure used in the completed sections.

## Step 03 — [Topic Name]

### 3.1 Overview

### 3.2 Explanation

### 3.3 Code Examples

```tsx
// Add code examples here
```

### 3.4 Important Notes

- 
- 

### 3.5 My Questions

- 

### 3.6 Practical Application

- 

---

## Step 04 — [Topic Name]

### 4.1 Overview

### 4.2 Explanation

### 4.3 Code Examples

### 4.4 Important Notes

### 4.5 My Questions

### 4.6 Practical Application

---

## Step 05 — [Topic Name]

### 5.1 Overview

### 5.2 Explanation

### 5.3 Code Examples

### 5.4 Important Notes

### 5.5 My Questions

### 5.6 Practical Application

---

# 4. General Notes & Additional Concepts

Use this section for concepts that are related to the article but are not necessarily separate article steps.

## Additional Concept 01 — [Name]

### Explanation

### Example

### Important Notes

---

## Additional Concept 02 — [Name]

### Explanation

### Example

### Important Notes

---

# 5. Questions & Things to Revisit

Keep questions that need further explanation or concepts that are not fully clear.

- [ ] 
- [ ] 
- [ ] 

---

# 6. Practical Assignments

Add assignments based on the concepts covered in the article.

## Assignment 01 — [Title]

**Objective:**

**Requirements:**

- 
- 
- 

**My Implementation:**

**What I Learned:**

---

## Assignment 02 — [Title]

**Objective:**

**Requirements:**

- 
- 
- 

**My Implementation:**

**What I Learned:**

---

# 7. Final Review

Complete this section after finishing the entire article.

### What did I learn?

### What concepts can I explain without looking at the notes?

### What concepts do I still need to practice?

### Final Project

Build an interactive application using the concepts covered throughout this guide.