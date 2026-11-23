# JavaScript Closures — Memory, Scope & Lexical Environment

## 1. JavaScript Memory

JavaScript uses memory to store and manage data while a program runs.

Two important memory areas in our simplified learning model are:

### Stack
- Manages function calls and execution contexts.
- Helps organize program execution.

### Heap
- Used to manage dynamic data such as Objects, Arrays, and Functions.

> Note: This is a simplified mental model. Actual JavaScript engines have more complex memory management.

---

## 2. References and Objects

Consider this example:

```js
const user1 = {
    name: "Ahmed"
};

const user2 = user1;

user2.name = "Ali";

console.log(user1.name); // "Ali"
```

Why?

Because `user1` and `user2` refer to the same Object.

- `user1` is a variable Binding.
- Its value is a Reference to an Object.
- The Object is managed in the Heap.
- `user2 = user1` copies the Reference, not the Object itself.

Both variables can access and modify the same Object.

---

## 3. Scope

Scope determines where a variable can be accessed.

```js
const name = "Ahmed";

function outer() {
    const age = 20;

    function inner() {
        console.log(age);
        console.log(name);
    }
}
```

Here:
- `name` belongs to the Global Scope.
- `age` belongs to the `outer` function's Scope.
- `inner` can access both variables.

### Lexical Scope

JavaScript uses Lexical Scoping.

This means variable accessibility is determined by where the function is written, not where it is called.

---

## 4. Lexical Environment

A Lexical Environment is an internal JavaScript mechanism that manages:
- Variable Bindings.
- The relationship with the Outer Environment.

A Binding is the connection between a variable name and its value.

For example:

```js
const age = 20;
```

JavaScript creates a Binding named `age`, associated with the value `20`.

Another example:

```js
const user = {
    name: "Ahmed"
};
```

The `user` Binding is associated with a Reference to the Object.

### Important Concept

**Lexical Environment is not something we manually create in our code.**

It is a term that describes how JavaScript internally manages variable environments and their relationships.

JavaScript handles this process automatically, even if the developer does not know about it.

---

## 5. Scope Chain

When JavaScript searches for a variable, it follows the Scope Chain.

Example:

```js
const name = "Ahmed";

function outer() {
    const age = 20;

    function inner() {
        const city = "Cairo";

        console.log(city);
        console.log(age);
        console.log(name);
    }
}
```

JavaScript searches in this order:

```text
inner Environment
       |
       v
outer Environment
       |
       v
Global Environment
```

The search starts in the current Environment.

If the variable is not found, JavaScript searches in the Outer Environment until it finds the variable or reaches the Global Environment.

An inner function can access outer variables, but an outer function cannot access variables inside an inner function.

---

## 6. What Is a Closure?

Consider:

```js
function createGreeting() {
    const message = "Hello!";

    return function () {
        console.log(message);
    };
}

const greet = createGreeting();

greet(); // "Hello!"
```

Why can `greet()` still access `message`?

Because the returned function retains access to the Lexical Environment where it was created.

Even after `createGreeting()` finishes executing, the required Environment remains accessible while the returned function can still reach it.

### Definition

A closure is created when a function retains access to variables from its surrounding Lexical Environment, even after the outer function has finished executing.

**Important:** A closure does not simply store a copy of a variable's value. It retains access to the variable Binding itself.

---

## 7. Closures Preserve State

Example:

```js
function createCounter() {
    let count = 0;

    return function () {
        count++;
        return count;
    };
}

const counter = createCounter();

console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3
```

Why does `count` continue increasing?

Because the returned function retains access to the same `count` Binding.

The Environment is not recreated every time `counter()` runs.

The function keeps accessing the existing Environment.

---

## 8. Closures Create Independent State

Consider:

```js
function createCounter() {
    let count = 0;

    return function () {
        count++;
        return count;
    };
}

const counterA = createCounter();
const counterB = createCounter();

console.log(counterA()); // 1
console.log(counterA()); // 2

console.log(counterB()); // 1
console.log(counterB()); // 2
```

### Key Concept — Remember This!

**Why does each counter have its own independent `count`?**

Because every call to `createCounter()` creates a new Lexical Environment.

Therefore:

- `counterA` closes over Environment A.
- `counterB` closes over Environment B.
- Each Environment contains its own `count` Binding.

```text
counterA
   |
   v
Environment A
   |
   v
count = 2


counterB
   |
   v
Environment B
   |
   v
count = 2
```

Both counters were created by the same function, but they do not share the same Environment.

---

## 9. Why Are Closures Useful?

Closures are useful for:

1. Maintaining state between function calls.
2. Creating function factories.
3. Encapsulating data.
4. Creating callbacks that access surrounding variables.
5. Working with asynchronous operations.

### Function Factory Example

```js
function createMultiplier(multiplier) {
    return function (number) {
        return number * multiplier;
    };
}

const double = createMultiplier(2);
const triple = createMultiplier(3);

console.log(double(5)); // 10
console.log(triple(5)); // 15
```

`double` retains access to `multiplier = 2`.

`triple` retains access to `multiplier = 3`.

Each returned function has its own Environment.

---

# Assignments

Try to solve these without running the code first.

## Assignment 1 — Understanding Scope

Explain why the following code works:

```js
const username = "Ahmed";

function outer() {
    const age = 20;

    function inner() {
        console.log(username);
        console.log(age);
    }

    inner();
}

outer();
```

Questions:

1. Which Scope contains `username`?
2. Which Scope contains `age`?
3. Why can `inner()` access both variables?
4. What happens if `outer()` tries to access a variable declared inside `inner()`?

## Assignment 2 — Closure and State

Predict the output:

```js
function createCounter() {
    let count = 0;

    return function () {
        count += 2;
        return count;
    };
}

const counter = createCounter();

console.log(counter());
console.log(counter());
console.log(counter());
```

Explain why.

## Assignment 3 — Independent Environments

Predict the output:

```js
function createCounter() {
    let count = 0;

    return function () {
        return ++count;
    };
}

const a = createCounter();
const b = createCounter();

console.log(a());
console.log(a());
console.log(b());
console.log(a());
console.log(b());
```

Questions:

1. What is the final value of `a`'s count?
2. What is the final value of `b`'s count?
3. Why don't they share the same `count`?

## Assignment 4 — Memory and References

Study this code:

```js
function createUser() {
    const user = {
        name: "Ahmed"
    };

    return function () {
        user.name = "Ali";
        console.log(user.name);
    };
}

const updateUser = createUser();

updateUser();
```

Explain:

1. Where is the `user` Binding located?
2. What does the `user` Binding refer to?
3. Why can `updateUser()` still access the Object?
4. What happens to the Object after `createUser()` finishes?

## Assignment 5 — Challenge: Multiple Closures

```js
function createBankAccount(initialBalance) {
    let balance = initialBalance;

    return {
        deposit(amount) {
            balance += amount;
            return balance;
        },

        withdraw(amount) {
            balance -= amount;
            return balance;
        },

        getBalance() {
            return balance;
        }
    };
}

const account1 = createBankAccount(100);
const account2 = createBankAccount(500);

console.log(account1.deposit(50));
console.log(account2.withdraw(100));
console.log(account1.getBalance());
console.log(account2.getBalance());
```

Questions:

1. Predict all outputs.
2. How can three methods access the same `balance`?
3. Why does `account1` not affect `account2`?
4. Why can't you directly access `balance` from outside?

---

# Final Checklist

Before considering yourself comfortable with Closures, make sure you can:

- [ ] Explain Stack and Heap at a basic conceptual level.
- [ ] Understand the difference between an Object and its Reference.
- [ ] Explain what a Binding is.
- [ ] Explain Lexical Scope.
- [ ] Explain Lexical Environment.
- [ ] Trace the Scope Chain.
- [ ] Explain why a function can access variables after its outer function finishes.
- [ ] Explain why separate function calls create independent Environments.
- [ ] Build a simple counter using closures.
- [ ] Use closures to encapsulate private data.