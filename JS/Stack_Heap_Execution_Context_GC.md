# JavaScript Memory: Stack, Heap, Execution Context & Garbage Collection

## 1. What is Memory?

When JavaScript runs a program, it needs memory to store data and manage code execution.

JavaScript uses two important memory concepts:

- **Stack:** Manages Execution Contexts and function calls.
- **Heap:** Stores objects and other dynamically allocated data.

---

## 2. What is the Stack?

The Stack is a memory structure that follows:

**LIFO = Last In, First Out**

This means the last item added is the first item removed.

JavaScript uses the Call Stack to manage code execution.

### What enters the Call Stack?

JavaScript has three main types of Execution Contexts:

1. Global Execution Context.
2. Function Execution Context.
3. Eval Execution Context.

### A. Global Execution Context

JavaScript creates a Global Execution Context when a script starts running.

Example:

```javascript
const name = "Ahmed";
const age = 20;

console.log(name);
```

Even without functions, the Global Execution Context exists.

### B. Function Execution Context

When JavaScript calls a function, it creates a new Function Execution Context and pushes it onto the Call Stack.

Example:

```javascript
function greet() {
    const message = "Hello";
}

greet();
```

The process:

1. Global Execution Context is created.
2. `greet()` is called.
3. A Function Execution Context is created.
4. It is pushed onto the Call Stack.
5. The function executes.
6. When the function finishes, its Execution Context is removed.

### C. Eval Execution Context

JavaScript can create an Eval Execution Context when executing code using `eval()`.

`eval()` is rarely recommended because of security and performance concerns.

---

## 3. What is an Execution Context?

An Execution Context is an internal environment created by JavaScript to manage code execution.

It contains information such as:

- Variable bindings.
- Lexical Environment and Scope information.
- The value of `this`.
- Other execution-related information.

Think of it as a workspace JavaScript prepares to execute a piece of code.

**Important:** An Execution Context is not a normal variable or an object that you create manually.

### Example

```javascript
const name = "Ahmed";

function greet() {
    const message = "Hello";
    console.log(message);
}

greet();
```

There are two relevant Execution Contexts:

**Global Execution Context:**
- Contains the global bindings, such as `name` and `greet`.
- Manages global code execution.

**Function Execution Context (greet):**
- Contains the local binding `message`.
- Manages the execution of `greet()`.

---

## 4. Function Object vs Function Execution Context

These are two different things.

Example:

```javascript
function greet() {
    console.log("Hello");
}
```

When the function is defined:
- A Function Object is created.
- The function object is typically stored in the Heap.

When the function is called:

```javascript
greet();
```

- A Function Execution Context is created.
- It enters the Call Stack.

Remember:

**Function Object = The function itself as a value.**

**Function Execution Context = The execution environment created when the function is called.**

---

## 5. What is a Binding?

A Binding is the connection between a name and its associated value inside a JavaScript environment.

Example:

```javascript
const age = 20;
```

Here:
- `age` is the binding name.
- `20` is its associated value.

Another example:

```javascript
const user = {
    name: "Ahmed"
};
```

Here:
- `user` is a binding.
- It holds a reference to the object.
- The object is typically stored in the Heap.

A binding is not the same as the object itself.

---

## 6. What is the Lexical Environment?

A Lexical Environment is an internal structure JavaScript uses to manage bindings and access to variables within a scope.

Example:

```javascript
const name = "Ahmed";

function greet() {
    const message = "Hello";
    console.log(name);
}
```

There are two environments:

**Global Environment:**
- `name`
- `greet`

**Function Environment:**
- `message`

When `greet()` tries to access `name`, JavaScript can search the outer environment and find it.

This is related to the Scope Chain.

---

## 7. What is the Heap?

The Heap is a memory area used for storing objects and other dynamically allocated data.

Example:

```javascript
const user = {
    name: "Ahmed",
    age: 20
};
```

Conceptually:

- The `user` binding exists in its Lexical Environment.
- It holds a reference to the object.
- The object itself is stored in the Heap.

Arrays and function objects are also objects and are typically stored in the Heap.

### Primitive Values

Examples:

```javascript
const age = 20;
const name = "Ahmed";
const isStudent = true;
```

These are primitive values, not objects.

JavaScript engines can optimize how they store values internally. Therefore, do not assume every primitive is physically stored in the Stack.

---

## 8. Stack vs Heap

| Stack | Heap |
|---|---|
| Manages Execution Contexts | Stores objects |
| Follows LIFO | Uses dynamic memory allocation |
| Handles function calls | Holds objects and arrays |
| Execution Contexts are pushed and popped | Objects can remain as long as they are reachable |

---

## 9. Garbage Collector (GC)

The Garbage Collector is a mechanism inside the JavaScript Engine that identifies memory that is no longer reachable and releases it.

Example:

```javascript
let user = {
    name: "Ahmed"
};

user = null;
```

After assigning `null`:
- The `user` binding no longer references the object.
- If no other references exist, the object becomes eligible for Garbage Collection.

**Important:** The object is not necessarily deleted immediately.

### Multiple References

```javascript
let user1 = {
    name: "Ahmed"
};

let user2 = user1;

user1 = null;
```

The object is still reachable through `user2`.

Therefore, it is not eligible for Garbage Collection yet.

Now:

```javascript
user2 = null;
```

If there are no other references, the object becomes eligible for Garbage Collection.

### Mark-and-Sweep

A common Garbage Collection approach:

1. **Mark:** Start from reachable roots and mark reachable objects.
2. **Sweep:** Identify unreachable objects and reclaim their memory.

---

## 10. Important Rules to Remember

1. JavaScript creates a Global Execution Context when a script starts.
2. Calling a function creates a Function Execution Context.
3. Execution Contexts are managed by the Call Stack.
4. The Call Stack follows LIFO.
5. A Function Object is different from its Function Execution Context.
6. A Binding connects a name to its associated value.
7. Objects and arrays are typically stored in the Heap.
8. A variable holding an object stores a reference to that object.
9. Garbage Collection releases memory occupied by unreachable objects.
10. Objects are not necessarily deleted immediately after becoming unreachable.

**Remember:** Stack manages execution, Heap stores objects, and Garbage Collector reclaims unreachable memory.

---

# Assignments

## Assignment 1: Identify the Stack and Heap

Analyze the following code:

```javascript
const username = "Ahmed";

const user = {
    name: "Ahmed"
};

function greet() {
    const message = "Hello";
}

greet();
```

Answer:

1. Which Execution Contexts enter the Call Stack?
2. Where is the object stored?
3. What is the binding name that references the object?
4. Where is the Function Object `greet` typically stored?
5. What happens when `greet()` finishes?

## Assignment 2: Function Calls

```javascript
function first() {
    second();
}

function second() {
    third();
}

function third() {
    console.log("Hello");
}

first();
```

Answer:

1. Write the order of Execution Contexts entering the Stack.
2. Write the order of Execution Contexts leaving the Stack.
3. How many Execution Contexts exist in the Stack while `third()` executes?

## Assignment 3: References and Heap

```javascript
let user1 = {
    name: "Ahmed"
};

let user2 = user1;

user1 = null;
```

Answer:

1. Does `user2` reference the same object as `user1` originally did?
2. Is the object eligible for Garbage Collection?
3. What happens after `user2 = null`?

## Assignment 4: Challenge

Analyze this code:

```javascript
const user = {
    name: "Ahmed"
};

function first() {
    const age = 20;

    const product = {
        price: 100
    };

    second();
}

function second() {
    const numbers = [10, 20, 30];
}

first();
```

Answer:

1. Identify all Execution Contexts.
2. Identify all objects stored in the Heap.
3. Explain what happens to the Stack when `second()` finishes.
4. Explain what happens to the local bindings when `first()` finishes.
5. Are `product` and `numbers` eligible for Garbage Collection after `first()` finishes? Assume there are no other references.

**Practice Tip:** Draw the Stack and Heap for every assignment. Do not just write the answers. Understanding the references and execution order is more important than memorizing definitions.