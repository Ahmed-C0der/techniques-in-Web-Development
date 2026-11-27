# Building Interactive Apps with Next.js

## Complete Notes – Simple English

## 1. Introduction

When a user interacts with an application, some operations require server-side work.

Examples:
- Updating a task.
- Changing its priority.
- Adding a comment.
- Deleting a comment.
- Loading new data.

These operations take time because of network requests and database operations.

During this time, the user should receive feedback instead of seeing old data without knowing what is happening.

This guide teaches us how to build responsive interfaces using:

- `Suspense`
- `useOptimistic`
- `useTransition`
- `useActionState`
- Server Functions
- Pending UI feedback
- Cache Components
- Prefetching

The example application is a Taskboard.

---

# Step 1: Stream Slow Data with Suspense

## The Problem

Imagine a task detail page that needs two things:

1. Task details.
2. Comments.

A simple implementation:

```tsx
export default async function TaskPage({ params }) {
  const { id } = await params

  const task = await getTask(id)
  const comments = await getComments(id)

  return (
    <>
      <TaskDetail task={task} />
      <CommentSection comments={comments} />
    </>
  )
}
```

The problem:

- The page waits for the task.
- Then it waits for the comments.
- Nothing appears until both operations finish.

This is called sequential blocking.

## The Solution: Suspense

Separate the slow operations into different components and give each one its own Suspense boundary.

```tsx
import { Suspense } from 'react'

export default function TaskPage({ params }) {
  return (
    <div>
      <Suspense fallback={<p>Loading task...</p>}>
        <TaskDetail params={params} />
      </Suspense>

      <Suspense fallback={<p>Loading comments...</p>}>
        <CommentSection params={params} />
      </Suspense>
    </div>
  )
}
```

Each component fetches its own data.

```tsx
async function TaskDetail({ params }) {
  const { id } = await params
  const task = await getTask(id)

  return <h1>{task.title}</h1>
}
```

## Important Concepts

**Suspense:**
- Defines a boundary around content that may take time.
- Displays a fallback while that content is loading.
- Allows different parts of the page to load independently.

**Streaming:**
- Allows the server to send and display parts of the page as they become ready.
- The user does not need to wait for the entire page.

### Main Idea

Use multiple Suspense boundaries when different parts of a page have independent loading times.

---

# Step 2: Respond Instantly to a Toggle

## The Problem

Each task has a priority:

- Low
- Medium
- High

Clicking the priority button calls a Server Function.

```tsx
'use client'

import { cyclePriority } from '@/features/task/task-actions'

export function TaskCard({ id, priority }) {
  return (
    <button onClick={() => cyclePriority(id)}>
      {priority}
    </button>
  )
}
```

The problem:

The Server Function updates the database, but the `priority` prop does not change immediately.

The user sees the old priority until the next server render arrives.

## The Solution: useOptimistic + useTransition

```tsx
'use client'

import { useOptimistic, useTransition } from 'react'

export function TaskCard({ id, priority }) {
  const [optimisticPriority, setOptimisticPriority] =
    useOptimistic(priority)

  const [, startTransition] = useTransition()

  function handlePriority() {
    startTransition(async () => {
      setOptimisticPriority(getNextPriority(optimisticPriority))

      await cyclePriority(id)
    })
  }

  return (
    <button onClick={handlePriority}>
      {optimisticPriority}
    </button>
  )
}
```

## What Happens?

1. The user clicks the priority button.
2. `startTransition` starts an asynchronous transition.
3. `setOptimisticPriority` updates the displayed value immediately.
4. The Server Function updates the database.
5. The server sends fresh data.
6. The optimistic value returns to the new server-provided value.

If the operation fails, the optimistic value returns to the original value.

## Important Concepts

**useOptimistic:**
- Provides a temporary value for the UI.
- Allows the interface to respond before the server confirms the operation.
- Returns to the base value when the transition ends.
- Fresh server data becomes the new base value.

**useTransition:**
- Runs updates as a transition.
- Provides an `isPending` value.
- Helps coordinate UI updates while asynchronous work is running.

**startTransition:**
- Starts a transition without needing the `useTransition` hook.
- Useful when you do not need the `isPending` value.

### Main Idea

Use `useOptimistic` when the UI should update immediately while waiting for the server.

---

# Step 3: Filter with Pending Feedback

## The Problem

The Taskboard has filter chips:

- Design
- Frontend
- Backend

Clicking a chip updates the URL using `router.push()`.

```tsx
router.push('/?label=frontend')
```

Next.js then renders the board using the new search parameters.

But while navigation is running:

- The selected chip still shows the old value.
- The board still shows the old tasks.
- The user receives no pending feedback.

## The Solution: Separate Responsibilities

Create two components.

### 1. LabelFilter

This component handles URL changes and navigation.

```tsx
'use client'

import { useRouter, useSearchParams } from 'next/navigation'

export function LabelFilter() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const current = searchParams.get('label') ?? null

  function filterAction(value) {
    const params = new URLSearchParams(searchParams.toString())

    if (value) {
      params.set('label', value)
    } else {
      params.delete('label')
    }

    router.push(`/?${params.toString()}`)
  }

  return (
    <ChipGroup
      items={labels}
      value={current}
      changeAction={filterAction}
    />
  )
}
```

### 2. ChipGroup

This is a reusable UI component.

It does not know how navigation works.

It only receives a callback called `changeAction`.

```tsx
'use client'

import { startTransition, useOptimistic } from 'react'

export function ChipGroup({ items, value, changeAction }) {
  const [optimisticValue, setOptimisticValue] =
    useOptimistic(value)

  const [isPending, setIsPending] =
    useOptimistic(false)

  function handleClick(newValue) {
    startTransition(async () => {
      setOptimisticValue(newValue)
      setIsPending(true)

      await changeAction(newValue)
    })
  }

  return (
    <div data-pending={isPending ? '' : undefined}>
      {items.map((item) => (
        <button
          key={item.value}
          onClick={() => handleClick(item.value)}
          className={
            item.value === optimisticValue ? 'active' : ''
          }
        >
          {item.label}
        </button>
      ))}
    </div>
  )
}
```

## What Is a Callback Prop?

A callback prop is a function passed from a parent component to a child component.

Example:

```tsx
<ChipGroup changeAction={filterAction} />
```

The child can call it:

```tsx
await changeAction(newValue)
```

The child does not need to know what the function does internally.

This makes components reusable.

## What Is data-pending?

`data-pending` is a custom HTML data attribute.

It exposes the pending state through the DOM.

```tsx
<div data-pending={isPending ? '' : undefined}>
```

An ancestor can react to this attribute using CSS.

For example:

```tsx
<div className="group">
  <ChipGroup />

  <Board className="group-has-data-pending:opacity-50" />
</div>
```

The board becomes less visible while filtering is pending.

## Understanding :has()

Tailwind provides variants such as:

```css
has-data-pending:opacity-30
```

This applies a style to an element if it contains a descendant with `data-pending`.

It is similar to:

```css
.card:has([data-pending]) {
  opacity: 0.3;
}
```

Another variant:

```css
group-has-data-pending:opacity-50
```

This uses an ancestor with the `group` class to style another element based on a pending descendant.

### Important Difference

- `has-data-pending`: styles the element that contains the pending descendant.
- `group-has-data-pending`: styles an element inside a group based on a pending descendant in that group.

### Performance Note

CSS `:has()` is useful for low-frequency changes.

Avoid using broad `:has()` selectors for high-frequency interactions such as dragging or scrolling because repeated recalculations can become expensive.

### Main Idea

A component can expose its internal pending state using a DOM attribute.

Other components can react to that state without lifting React state or passing many props.

---

# Step 4: Add Comments with Instant Feedback

## The Problem

A comment form sends a comment to the server.

```tsx
const [content, setContent] = useState('')

async function handleSubmit() {
  await addComment(taskId, content)
  setContent('')
}
```

The problem:

- The input stays filled while waiting.
- The new comment does not appear immediately.
- The user waits for the next server render.

## The Solution: useOptimistic

Separate comments into two groups:

1. Persisted comments: real comments from the server.
2. Pending comments: temporary comments shown while the server is processing the request.

```tsx
'use client'

import { useOptimistic, useRef } from 'react'

export function OptimisticComments({ taskId }) {
  const [pendingComments, setPendingComments] =
    useOptimistic([])

  const formRef = useRef(null)

  return (
    <>
      <form
        ref={formRef}
        action={async (formData) => {
          const content = formData.get('content')?.trim()

          if (!content) return

          formRef.current?.reset()

          const id = crypto.randomUUID()

          setPendingComments((current) => [
            {
              id,
              content,
              userName: 'You',
              createdAt: new Date().toISOString(),
            },
            ...current,
          ])

          await addComment(taskId, content)
        }}
      >
        <input name="content" required />
        <button type="submit">Send</button>
      </form>

      {pendingComments.map((comment) => (
        <CommentCard
          key={comment.id}
          comment={comment}
          pending
        />
      ))}
    </>
  )
}
```

## What Happens on Submit?

1. The form reads the comment content.
2. `formRef.current?.reset()` clears the input immediately.
3. A temporary comment is added using `setPendingComments`.
4. The Server Function saves the comment.
5. The next server render contains the real comment.
6. The temporary comment disappears.
7. The real comment appears in the persisted list.

## Why Does the Pending List Start with []?

```tsx
const [pendingComments, setPendingComments] = useOptimistic([])
```

The initial value is an empty array.

It represents temporary comments only.

When the transition finishes, the optimistic state returns to the base value.

This happens whether the operation succeeds or fails.

- If successful: the real comment appears in the server-rendered list.
- If unsuccessful: the temporary comment disappears, and no real comment appears.

## Why Use useRef to Reset the Form?

```tsx
formRef.current?.reset()
```

This directly resets the HTML form.

The article uses it because ordinary `useState` updates inside a transition can be deferred until the transition completes, while the form reset happens immediately.

### Main Idea

Use `useOptimistic` to show temporary comments while the server saves the real data.

---

# Step 5: Move Cards Between Columns

## The Taskboard

The board has three columns:

- Todo
- In Progress
- Done

A task can be dragged from one column and dropped into another.

The drag-and-drop interaction handles the mouse movement and detects the drop target.

The React code handles the data update after the drop.

## The Problem

When a card is dropped:

1. A Server Function updates its status.
2. The server processes the request.
3. The next server render arrives.
4. The card appears in the new column.

Without optimistic UI, the card stays in its old column while waiting.

## The Solution: useOptimistic with a Reducer

```tsx
'use client'

import { use, useOptimistic } from 'react'
import { startTransition } from 'react'

export function Board({ tasksPromise }) {
  const tasks = use(tasksPromise)

  const [optimisticTasks, moveTask] = useOptimistic(
    tasks,
    (currentTasks, action) =>
      currentTasks.map((task) =>
        task.id === action.taskId
          ? { ...task, status: action.status }
          : task
      )
  )

  function handleDrop(targetStatus, taskId) {
    startTransition(async () => {
      moveTask({
        taskId,
        status: targetStatus,
      })

      await updateStatus(taskId, targetStatus)
    })
  }

  return (
    <div>
      {columns.map((column) => (
        <Column
          key={column.status}
          tasks={optimisticTasks.filter(
            (task) => task.status === column.status
          )}
          onDrop={(taskId) =>
            handleDrop(column.status, taskId)
          }
        />
      ))}
    </div>
  )
}
```

## Understanding the Reducer

The reducer receives:

1. The current task list.
2. An action describing the requested change.

Example action:

```tsx
{
  taskId: '101',
  status: 'done'
}
```

The reducer creates a new array and changes only the matching task.

```tsx
currentTasks.map((task) =>
  task.id === action.taskId
    ? { ...task, status: action.status }
    : task
)
```

The other tasks remain unchanged.

## Why Does the Card Move?

Each column filters the task list using its status.

```tsx
optimisticTasks.filter(
  (task) => task.status === column.status
)
```

When the status changes optimistically:

- The card disappears from its old column.
- The card appears in its new column.

React updates the UI based on the new data.

## Important Concepts

**use():**

Unwraps a Promise inside a React component.

```tsx
const tasks = use(tasksPromise)
```

**useOptimistic with a reducer:**

Useful when the optimistic update requires more complex logic.

**startTransition:**

The optimistic move already gives visual feedback, so the example does not need `useTransition`'s `isPending`.

**Error handling:**

If the Server Function returns an expected error, the optimistic move can revert and the application can display a toast.

Unexpected errors can reach the nearest Error Boundary.

### Important Note

The article focuses on the optimistic data update.

It does not implement the drag-and-drop mouse interaction itself.

A drag-and-drop library or API handles that part.

### Main Idea

The drag-and-drop system detects where the card was dropped.

`useOptimistic` updates the task data immediately.

The Server Function saves the real status in the database.

---

# Step 6: Manage Form Lifecycle with useActionState

## The Problem

The Taskboard has a Create Task dialog.

The form needs to manage:

- Submission state.
- Input values.
- Dialog visibility.
- Form reset after success.

Managing everything manually requires multiple state variables.

```tsx
const [isOpen, setIsOpen] = useState(false)
const [isSubmitting, setIsSubmitting] = useState(false)
```

This can become difficult to coordinate.

## The Solution: useActionState

```tsx
'use client'

import { useActionState, startTransition, useState } from 'react'

export function CreateTaskModal() {
  const [isOpen, setIsOpen] = useState(false)

  const [{ key }, formAction, isPending] = useActionState(
    async (prevState, formData) => {
      const title = String(formData.get('title'))

      if (!title.trim()) return prevState

      await createTask({
        title,
        description: String(formData.get('description')),
      })

      startTransition(() => setIsOpen(false))

      return {
        key: prevState.key + 1,
      }
    },
    { key: 0 }
  )

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <form action={formAction}>
        <div key={key}>
          <input name="title" required />
          <input name="description" />
        </div>

        <button type="submit" disabled={isPending}>
          {isPending ? 'Creating...' : 'Create Task'}
        </button>
      </form>
    </Dialog>
  )
}
```

## Understanding useActionState

```tsx
const [state, formAction, isPending] = useActionState(
  action,
  initialState
)
```

It returns:

- `state`: the latest result returned by the action.
- `formAction`: the function passed to the form.
- `isPending`: whether the action is running.

The action receives:

```tsx
async function action(prevState, formData) {
  // ...
}
```

The first argument is the previous state.

The second argument is the submitted FormData.

## Why Use a key?

The example returns:

```tsx
return {
  key: prevState.key + 1,
}
```

Then uses:

```tsx
<div key={key}>
  <input name="title" />
</div>
```

When the key changes, React remounts that subtree.

This resets the inputs inside it.

This is useful for resetting custom form controls and components that have their own internal state.

## Why Use startTransition After await?

Consider:

```tsx
await createTask()

setIsOpen(false)
```

State updates after `await` are not automatically part of the original transition.

The article uses:

```tsx
await createTask()

startTransition(() => setIsOpen(false))
```

This coordinates closing the dialog with the board update.

## Side Effects After await

Some operations do not update React state:

```tsx
await createTask()

toast.success('Task created')
```

Examples:
- Toast messages.
- Analytics.
- Focus changes.

These do not need `startTransition` because they do not update rendered React state.

### Main Idea

Use `useActionState` when a form needs submission status, a returned result, and coordinated form lifecycle management.

---

# Step 7: Signal Pending Deletion to a Parent

## The Problem

A comment card has a Delete button.

When the user clicks it, the server deletes the comment.

But the card stays fully visible until the next server render.

The parent card needs to know that deletion is pending.

## The Solution: data-pending + useOptimistic

```tsx
'use client'

import { useOptimistic } from 'react'

export function DeleteButton({ deleteAction }) {
  const [isPending, setIsPending] = useOptimistic(false)

  return (
    <form
      action={async () => {
        setIsPending(true)
        await deleteAction()
      }}
    >
      <button
        type="submit"
        disabled={isPending}
        data-pending={isPending ? '' : undefined}
      >
        Delete
      </button>
    </form>
  )
}
```

The button knows when the deletion is pending.

It exposes this information using `data-pending`.

## How Does the Parent React?

```tsx
<div className="has-data-pending:opacity-30">
  <p>Comment content</p>

  <DeleteButton deleteAction={deleteAction} />
</div>
```

The parent card becomes 30% opaque when it contains a descendant with `data-pending`.

No state needs to be lifted to the parent.

No extra pending prop needs to be passed through the component tree.

## Why Pass deleteAction Instead of commentId?

The parent prepares the correct deletion function:

```tsx
<CommentCard
  comment={comment}
  deleteAction={
    comment.userName === 'You'
      ? deleteComment.bind(null, comment.id)
      : undefined
  }
/>
```

`bind(null, comment.id)` creates a new function with the comment ID already attached.

Calling:

```tsx
deleteAction()
```

is equivalent to:

```tsx
deleteComment(comment.id)
```

This keeps `DeleteButton` reusable.

The button only needs to execute the function it receives.

### Main Idea

A child component can expose its pending state through a DOM attribute.

A parent can react to that state using CSS without lifting React state.

---

# Step 8: Make Repeat Navigation Instant

## The Problem

When users navigate between pages:

- The same server reads may run again.
- The same loading fallbacks may appear again.
- Users wait for data they may have already requested.

The solution is to cache reusable server reads and prefetch destination pages.

## 1. Enable Cache Components

In `next.config.ts`:

```ts
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheComponents: true,
}

export default nextConfig
```

Cache Components are introduced in Next.js 16.

Steps 1–7 can work without this feature.

### Important Note

Enabling Cache Components affects all routes.

Request data such as:

- `cookies()`
- `headers()`
- `searchParams`

may require Suspense boundaries when used outside them, so Next.js can handle dynamic parts separately from prerendered content.

## 2. Cache Reusable Reads

Example:

```tsx
import { cacheLife, cacheTag } from 'next/cache'

export async function getTask(id: string) {
  'use cache'

  cacheLife('hours')
  cacheTag('tasks', `task-${id}`)

  return getTaskById(id)
}
```

### Understanding the APIs

**'use cache'**

Marks the function result as cacheable and reusable.

**cacheLife('hours')**

Sets the cache lifetime profile.

It controls how long the cached result can be used before it needs revalidation according to that profile.

**cacheTag()**

Adds tags to the cached result.

Tags help identify which cached data should be invalidated after a mutation.

## 3. Why Use Two Tags?

```tsx
cacheTag('tasks', `task-${id}`)
```

The example uses two tags.

**tasks**

A broad tag for the task list.

**task-${id}**

A specific tag for one task.

For example:

```tsx
getTask('101')
```

Gets these tags:

```text
tasks
task-101
```

Another task:

```tsx
getTask('102')
```

Gets:

```text
tasks
task-102
```

This allows the application to target a specific task or a broader group of task-related cached reads.

Tags are labels attached to cached data. They are not database tables.

## 4. Invalidate Cached Data with updateTag

When a task changes, its cached data may become outdated.

```tsx
'use server'

import { updateTag } from 'next/cache'

export async function updateStatus(taskId, newStatus) {
  const updated = await updateTaskStatus(taskId, newStatus)

  if (!updated) {
    return {
      success: false,
      error: 'Task no longer exists',
    }
  }

  updateTag('tasks')
  updateTag(`task-${taskId}`)

  return {
    success: true,
    status: newStatus,
  }
}
```

The sequence:

1. Update the database.
2. Invalidate the affected cache tags.
3. The next read gets fresh data instead of the outdated cached result.

## 5. refresh() vs updateTag()

These functions have different responsibilities.

**refresh():**

- Reruns dynamic work for the current route.
- Requests fresh Server Component output.
- Leaves cached entries in place.

**updateTag():**

- Invalidates cached entries with the specified tag.
- Useful when a mutation changes cached data.
- Helps the next read get fresh data.

### Example: Comments

The article keeps comments dynamic because users expect the discussion to update immediately.

When a comment is added or deleted:

```tsx
await addComment(taskId, content)

refresh()
```

This reruns the dynamic comment read without invalidating the task cache.

### Example: Tasks

When a task changes:

```tsx
await updateTaskStatus(taskId, newStatus)

updateTag('tasks')
updateTag(`task-${taskId}`)
```

This invalidates the affected cached task data.

## 6. revalidateTag and revalidatePath

These are related APIs, but they are not the main APIs used in the article's example.

**revalidateTag():**

- Targets cached entries by tag.
- Can mark them stale so they are refreshed according to the selected revalidation profile.
- Commonly used with the `'max'` profile for stale-while-revalidate behavior.

**revalidatePath():**

- Targets a specific route or layout path for revalidation.
- Useful when you want to revalidate data associated with a particular route.

### Quick Comparison

| API | Main Responsibility |
|---|---|
| `refresh()` | Rerun dynamic work on the current route |
| `updateTag()` | Immediately invalidate tagged cache entries |
| `revalidateTag()` | Revalidate tagged cache entries |
| `revalidatePath()` | Revalidate a specific route or layout |

Remember:

- `refresh()` is about refreshing dynamic work.
- `updateTag()` is about invalidating tagged cached data.
- `revalidatePath()` is about a route.
- `revalidateTag()` is about tagged data.

## 7. Prefetch the Destination

Next.js can prefetch a destination before the user clicks its link.

```tsx
<Link href={`/task/${id}`} prefetch={true}>
  <TaskCard task={task} />
</Link>
```

This helps prepare the destination page in advance.

### What Is Partial Prefetching?

In Next.js 16.3 and later, Partial Prefetching can prefetch the shared App Shell.

The App Shell contains the route output shared across links for the current user.

However, it does not include URL-specific data such as:

- `params`
- `searchParams`

To prefetch URL-specific work, use:

```tsx
prefetch={true}
```

This allows Next.js to resolve the destination's URL-specific work before the user clicks.

### Important Difference

Cached reads can be reused and invalidated using tags.

Dynamic reads may still require real server work during prefetching.

### Main Idea

Caching reduces repeated server reads.

Prefetching prepares the next page before navigation.

Together, they help navigation feel instant.

---

# Final Review: Which Tool Should I Use?

| Situation | Use |
|---|---|
| Slow data should load without blocking the entire page | `Suspense` |
| A value should update immediately while the server works | `useOptimistic` |
| Async work needs pending state or coordinated UI updates | `useTransition` |
| A form needs pending state, results, and reset behavior | `useActionState` |
| A parent should react to a child's pending state | `data-pending` + CSS |
| Reusable server reads should be cached | `'use cache'` |
| Cached data needs tags | `cacheTag()` |
| Tagged cached data needs immediate invalidation | `updateTag()` |
| Dynamic work on the current route needs refreshing | `refresh()` |
| Tagged cached data needs revalidation | `revalidateTag()` |
| A specific route needs revalidation | `revalidatePath()` |
| The next page should be prepared before clicking | `<Link prefetch={true} />` |

---

# Important Concepts to Remember

## 1. Optimistic UI

Optimistic UI means updating the interface before the server confirms the operation.

It improves perceived speed.

The server remains responsible for saving the real data.

## 2. Base State vs Optimistic State

`useOptimistic` does not permanently save data.

It creates a temporary UI state based on the original state.

When the transition finishes:

- Successful operation: fresh server data becomes the new base state.
- Failed operation: the UI returns to the previous base state.

## 3. Server Functions

Server Functions perform server-side operations.

Examples:

- Creating tasks.
- Updating task status.
- Deleting comments.
- Adding comments.

They can be called from Client Components through supported React and Next.js patterns.

## 4. Pending Feedback

Users should know when an operation is running.

Feedback can be:

- Changing a value immediately.
- Showing a loading message.
- Disabling a button.
- Fading a card.
- Displaying a temporary comment.

## 5. Component Responsibilities

Reusable components should not need to know every detail of the application.

A parent can provide a callback or action.

The child handles its UI and executes the provided function.

---

# Assignments

## Assignment 1: Priority Toggle

Create a task priority button.

Requirements:

- Use `useOptimistic`.
- Change priority immediately.
- Call a Server Function.
- Revert if the operation fails.

## Assignment 2: Reusable Filter

Create a reusable `ChipGroup`.

Requirements:

- Accept `items`.
- Accept `value`.
- Accept a `changeAction` callback.
- Use optimistic selection.
- Expose pending state using `data-pending`.

## Assignment 3: Comments

Build a comment form.

Requirements:

- Use a Server Component for persisted comments.
- Use `useOptimistic` for pending comments.
- Clear the form immediately.
- Display the pending comment before server confirmation.

## Assignment 4: Kanban Board

Build three columns:

- Todo
- In Progress
- Done

Requirements:

- Implement drag and drop.
- Use `useOptimistic` with a reducer.
- Update the task status on drop.
- Save the status using a Server Function.
- Handle expected errors.

## Assignment 5: Create Task Dialog

Build a task creation form.

Requirements:

- Use `useActionState`.
- Show pending state.
- Reset inputs after success using a changing key.
- Close the dialog after successful creation.
- Display a success toast.

## Assignment 6: Pending Deletion

Build a reusable DeleteButton.

Requirements:

- Accept a `deleteAction` prop.
- Use `useOptimistic(false)`.
- Expose pending state using `data-pending`.
- Make the parent card fade using `has-data-pending`.

## Assignment 7: Caching

Enable Cache Components.

Requirements:

- Cache task reads using `'use cache'`.
- Set a cache lifetime using `cacheLife`.
- Add general and per-task tags using `cacheTag`.
- Invalidate affected data using `updateTag`.
- Keep comments dynamic and refresh them using `refresh()`.
- Prefetch task detail pages.

---

# Final Takeaway

Building interactive applications is not only about making buttons work.

It is about managing what users see while server operations are running.

The main ideas are:

1. Use `Suspense` to stream slow content.
2. Use `useOptimistic` to update the UI immediately.
3. Use transitions to coordinate asynchronous work.
4. Use `useActionState` to manage form lifecycle.
5. Use DOM attributes and CSS to share pending feedback.
6. Use caching to avoid unnecessary repeated reads.
7. Use prefetching to prepare pages before navigation.

The goal is to make the application feel responsive while keeping the server responsible for the real data.