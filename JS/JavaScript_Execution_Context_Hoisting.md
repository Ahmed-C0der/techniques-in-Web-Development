# JavaScript Execution Context & Hoisting

## 1. Execution Context

An **Execution Context** is the environment where JavaScript prepares and executes code.

There are two main types:

- **Global Execution Context (GEC):** Created when JavaScript starts running a script.
- **Function Execution Context (FEC):** Created every time a function is called.

### Lexical Environment vs Execution Context

- **Lexical Environment:** Determines where variables and functions are written and their scope.
- **Execution Context:** Manages the execution of the code.

## 2. Execution Context Phases

Every Execution Context has two main phases:

### A. Creation Phase

JavaScript prepares the environment:

- Creates memory for variables and functions.
- Initializes `var` variables with `undefined`.
- Stores Function Declarations completely in memory.
- Sets up `this` and other execution information.

### B. Execution Phase

JavaScript executes the code line by line:

- Assigns values to variables.
- Calls functions.
- Executes statements.

## 3. Global Execution Context (GEC)

- Created when a JavaScript script starts.
- In browsers, the global object is `window`.
- In a classic browser script, global `this` refers to `window`.
- Global variables and functions are prepared during the Creation Phase.

Example:

```js
var blog = "freeCodeCamp";

function logBlog() {
  console.log(this.blog);
}
```

During Creation Phase:

```js
blog = undefined;
logBlog = function() { ... };
```

During Execution Phase:

```js
blog = "freeCodeCamp";
```

The function is not executed until it is called.

## 4. Function Execution Context (FEC)

A new Function Execution Context is created every time a function is called.

It has its own:

- Local variables.
- Parameters.
- `arguments` object.
- `this` value.

Example:

```js
function first() {
  console.log("First");

  function second() {
    console.log("Second");
  }

  second();
}

first();
```

Each function call creates its own Execution Context.

## 5. Hoisting

**Hoisting** means JavaScript prepares variable and function declarations before executing the code.

JavaScript does not physically move code to the top.

### A. Variable Hoisting (`var`)

`var` variables are initialized with `undefined` during the Creation Phase.

Example:

```js
console.log(name);

var name = "Ahmed";
```

Output:

```js
undefined
```

Why?

1. Creation Phase: `name` is initialized with `undefined`.
2. Execution Phase: `console.log(name)` prints `undefined`.
3. JavaScript assigns `"Ahmed"` to `name`.

### B. Function Hoisting

Function Declarations are stored completely in memory during the Creation Phase.

This means we can call them before their declaration.

Example:

```js
sayHello();

function sayHello() {
  console.log("Hello");
}
```

Output:

```text
Hello
```

## 6. Function Declaration vs Function Expression

### Function Declaration

```js
sayHello();

function sayHello() {
  console.log("Hello");
}
```

Works because the entire function is available during the Creation Phase.

### Function Expression

```js
sayHello();

var sayHello = function() {
  console.log("Hello");
};
```

Throws:

```text
TypeError: sayHello is not a function
```

Why?

- `sayHello` is initialized with `undefined`.
- The function is assigned later during the Execution Phase.
- Calling `undefined` as a function causes a TypeError.

## 7. let and const Hoisting

`let` and `const` are also hoisted, but they are not initialized with `undefined`.

They remain in the **Temporal Dead Zone (TDZ)** until their declaration is initialized.

Example:

```js
console.log(name);

let name = "Ahmed";
```

Output:

```text
ReferenceError
```

### Quick Comparison

| Feature | var | let | const |
|---|---|---|---|
| Hoisted | Yes | Yes | Yes |
| Initialized with `undefined` | Yes | No | No |
| TDZ | No | Yes | Yes |
| Can be reassigned | Yes | Yes | No |

## 8. Important Rules

1. Define variables and functions before using them whenever possible.
2. Function Declarations can be called before their declaration.
3. Function Expressions follow the hoisting rules of their variable declaration.
4. `var` is initialized with `undefined`.
5. `let` and `const` cannot be accessed before initialization because of TDZ.
6. Every function call creates a new Function Execution Context.

---

## Key Takeaways

- **Execution Context:** The environment that manages code execution.
- **Creation Phase:** Prepares memory and declarations.
- **Execution Phase:** Runs the code and assigns values.
- **Hoisting:** Preparing declarations before code execution.
- **Function Declaration:** Fully available during Creation Phase.
- **TDZ:** The period when `let` and `const` cannot be accessed before initialization.