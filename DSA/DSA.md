# DSA IN JS

## Defination
data structure is a collection of data values, the relationships among them, and the functions or operations that can be applied to that data.

## Kind of Data in JS

JavaScript has primitive (built in) and non-primitive (not built in) data structures.

Primitive data structures come by default with the programming language and you can implement them out of the box (like arrays and objects). Non-primitive data structures don't come by default and you have to code them up if you want to use them.

Different data structures exist because some of them are better suited for certain kind of operations. You will probably be able to tackle most programming tasks with built-in data structures, but for some very specific tasks a non-primitive data structure may come in handy.

## Arrays
An array is a collection of items stored at contiguous memory locations.

Each item can be accessed through its index (position) number. Arrays always start at index 0, so in an array of 4 elements we could access the 3rd element using the index number 2.
```js
const arr = ['a', 'b', 'c', 'd']
console.log(arr[2]) // c

```
The length property of an array is defined as the number of elements it contains. If the array contains 4 elements, we can say the array has a length of 4.

```js
const arr = ['a', 'b', 'c', 'd']
console.log(arr.length) // 4

```
In some programming languages, the user can only store values of the same type in one array and the length of the array has to be defined at the moment of its creation and can't be modified afterwards.

In JavaScript that's not the case, as we can store values of any type in the same array and the length of it can be dynamic (it can grow or shrink as much as necessary).


In some programming languages, the user can only store values of the same type in one array and the length of the array has to be defined at the moment of its creation and can't be modified afterwards.

In JavaScript that's not the case, as we can store values of any type in the same array and the length of it can be dynamic (it can grow or shrink as much as necessary).


### Drawbacks in Arr
As I mentioned, in arrays, each element has an index defined by its position in the array. When we add a new item at the end of the array, it just takes the index number that follows the previous last item in the array.

But when we add/delete a new item at the beginning or the middle of the array, the indexes of all the elements that come after the element added/deleted have to be changed. This of course has a computational cost, and is one of the weaknesses of this data structure.

Arrays are useful when we have to store individual values and add/delete values from the end of the data structure. But when we need to add/delete from any part of it, there are other data structures that perform more efficiently (we'll talk about them later on).
`This of course has a computational cost, and is one of the weaknesses of this data structure.`

### Built in Methods
In JavaScript, arrays come with many built-in properties and methods we can use with different purposes, such as adding or deleting items from the array, sorting it, filtering its values, know its, length and so on.You can find a full list of array methods [here](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array).😉




## Objects (hashed tables)
In JavaScript, an object is a collection of key-value pairs. This data structure is also called map, dictionary or hash-table in other programming languages.

A typical JS object looks like this:
```js
const obj = {
    prop1: "I'm",
    prop2: "an",
    prop3: "object"
}
```

### how to create Obj
We use curly braces to declare the object. Then declare each key followed by a colon, and the corresponding value.

An important thing to mention is that each key has to be unique within the object. You can't have two keys with the same name.
### More info about Obj
Objects can store both values and functions. When talking about objects, values are called properties, and functions are called methods.
```js
const obj = {
    prop1: "Hello!",
    prop3: function() {console.log("I'm a property dude!")
}}

```
To access properties you can use two different syntaxes, either object.property or object["property"]. To access methods we call object.method().
```js
console.log(obj.prop1) // "Hello!"
console.log(obj["prop1"]) // "Hello!"
obj.prop3() // "I'm a property dude!"
```

### Assign new values
```js
obj.prop4 = 125
obj["prop5"] = "The new prop on the block"
obj.prop6 = () => console.log("yet another example")

console.log(obj.prop4) // 125
console.log(obj["prop5"]) // "The new prop on the block"
obj.prop6() // "yet another example"

```
### Built in Methods

Like arrays, in JavaScript objects come with many built-in methods that allow us to perform different operations and get information from a given object. A full list can be found [here](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object).
# OOP (Object-Oriented Programming)

## 1. Definition of OOP

OOP stands for Object-Oriented Programming.

It is a programming paradigm based on organizing code into Objects that contain data (properties) and behavior (methods).

Instead of writing separate variables and functions, we group related data and functions together inside Objects.

## 2. Class vs Object

### Definition of Class

A Class is like an Object in collecting data and methods together, but it's more like a function that creates Objects with a fixed structure and behavior but possibly different data values.

We use it to create multiple Objects that share the same structure and behavior.

`Class = Template for creating Objects with a shared structure and behavior.`

### Example

```js
class User {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    sayHello() {
        console.log(`Hello ${this.name}`);
    }
}

const user1 = new User("Ahmed", 20);
const user2 = new User("Yasmeen", 18);

// RESULT
/*
user1 = {
    name: "Ahmed",
    age: 20
}

user2 = {
    name: "Yasmeen",
    age: 18
}
*/

user1.sayHello(); // Hello Ahmed
user2.sayHello(); // Hello Yasmeen
```

### Important Concepts

**1. Constructor**

A special method that runs automatically when creating a new Object using the `new` keyword.

Its job is to initialize the Object's properties.

```js
constructor(name, age) {
    this.name = name;
    this.age = age;
}
```

**2. This**

`this` refers to the current Object.

```js
this.name = name;
```

- `this.name`: The property inside the current Object.
- `name`: The value passed to the constructor.

Example:

```js
const user1 = new User("Ahmed", 20);
```

Here, `this.name` becomes `"Ahmed"` and `this.age` becomes `20`.

**3. Methods**

Methods are functions defined inside a Class.

```js
sayHello() {
    console.log(`Hello ${this.name}`);
}
```

We can call them using the Object:

```js
user1.sayHello();
```

**4. Prototype and Shared Methods**

Methods defined inside a JavaScript Class are stored in the Class's prototype instead of being recreated inside every Object.

This means all Objects created from the same Class share the same methods.

```js
console.log(user1.sayHello === user2.sayHello);
// true

console.log(user1.hasOwnProperty("sayHello"));
// false
```

Each Object has its own properties, but they share the methods through the prototype.

**Important Note:**

- Changing a method on the shared prototype affects all Objects that inherit from it.
- Overriding a method on one Object affects only that Object.

### Class vs Function Constructor

A Class is similar to a constructor function because both can create Objects using `new`.

**Using Function Constructor:**

```js
function User(name, age) {
    this.name = name;
    this.age = age;
}

const user1 = new User("Ahmed", 20);
```

**Using Class:**

```js
class User {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
}

const user1 = new User("Ahmed", 20);
```

Both approaches create Objects with the same properties.

However, Classes provide cleaner syntax and support OOP features such as inheritance.

---

# Data Structures

## 1. Definition

A Data Structure is a way of organizing and storing data so we can access and modify it efficiently.

Different Data Structures are designed for different purposes.

Examples:

- Arrays
- Linked Lists
- Stacks
- Queues
- Trees
- Graphs
- Hash Tables

---

# Stacks

## 1. Definition

Stacks are a data structure that store information in the form of a list.

They allow only adding and removing elements under a LIFO pattern (Last In, First Out).

In Stacks, elements can't be added or removed out of order. They always have to follow the LIFO pattern.

### Example to Understand

To understand how this works, imagine a stack of papers on top of your desk.

You can only add more papers to the stack by placing them on top of all the others.

And you can remove a paper from the stack only by taking the one that is on top of all the others.

Last In, First Out. LIFO.

`In short: The last thing you add is the first thing you get out. You only add and remove elements from the same end (the top).`

## 2. Basic Stack Methods

- `push(value)`: Adds a new element to the top of the Stack.
- `pop()`: Removes and returns the element at the top of the Stack.

## 3. Examples of Stack Usage

- JavaScript's Call Stack.
- Managing function invocations in programming languages.
- Undo/Redo functionality in many applications.
- Browser history navigation.
- Expression evaluation and parentheses matching.

---

# Implementing a Stack using a Linked List

## 1. What is a Linked List?

A Linked List is a data structure made of Nodes connected together through references (pointers).

Unlike Arrays, its elements are not accessed directly using indexes.

Each Node knows its value and where the next Node is located.

### Node Structure

Each Node contains two properties:

1. `value`: Stores the actual data.
2. `next`: Points to the next Node.

```js
class Node {
    constructor(value) {
        this.value = value;
        this.next = null;
    }
}

const node1 = new Node("A");
const node2 = new Node("B");

node1.next = node2;
```

The result:

```text
node1                 node2
  |                     |
  v                     v
[A | next] ----------> [B | null]
```

**Important Notes:**

- `next` stores a reference to another Node, not just its value.
- `null` means there is no next Node.
- A Node is just one element of the Linked List.
- A Linked List is a collection of connected Nodes.

---

## 2. Stack Class Structure

Our Stack contains three main properties:

| Property | Meaning |
|---|---|
| `first` | Points to the first Node (the Top of the Stack). |
| `last` | Points to the last Node. |
| `size` | Stores the number of elements. |

### Initial State

```js
class Stack {
    constructor() {
        this.first = null;
        this.last = null;
        this.size = 0;
    }
}

const stack = new Stack();
```

Initially:

```js
{
    first: null,
    last: null,
    size: 0
}
```

**Why?**

- `first = null`: There is no first Node.
- `last = null`: There is no last Node.
- `size = 0`: The Stack is empty.

---

# 3. Push Method (Insertion)

### Definition

The `push()` method adds a new Node to the top (beginning) of the Stack.

### Code

```js
push(val) {
    var newNode = new Node(val);

    if (!this.first) {
        this.first = newNode;
        this.last = newNode;
    } else {
        var temp = this.first;

        this.first = newNode;

        this.first.next = temp;
    }

    return ++this.size;
}
```

### Step-by-Step Explanation

**Step 1: Create a new Node**

```js
var newNode = new Node(val);
```

We create a new Node containing the value passed to the method.

Example:

```js
stack.push("A");
```

The new Node will be:

```js
{
    value: "A",
    next: null
}
```

**Step 2: Check if the Stack is empty**

```js
if (!this.first)
```

The `!` operator means NOT.

Because `first` initially equals `null`:

```js
!null // true
```

So this condition checks whether the Stack is empty.

**Step 3: Handle the first Node**

```js
this.first = newNode;
this.last = newNode;
```

If the Stack is empty, the new Node becomes both the first and last Node.

Why?

Because we only have one Node, so it is simultaneously the first and last element.

```text
first
  |
  v
[A | null]
  ^
  |
last

size = 1
```

**Step 4: Handle the next Nodes**

If the Stack is not empty, we execute the `else` block.

```js
var temp = this.first;
```

We save the current first Node inside a temporary variable called `temp`.

Why?

Because we are going to change `first`, but we still need to remember where the old first Node is.

Example:

Before adding B:

```text
first
  |
  v
[A | null]
```

After saving the reference:

```text
temp  ------> A
first ------> A
```

Both variables point to the same Node.

**Step 5: Update first**

```js
this.first = newNode;
```

We make `first` point to the new Node.

Now:

```text
first ------> B

temp  ------> A
```

**Step 6: Connect the new Node to the old Node**

```js
this.first.next = temp;
```

We make the new Node's `next` property point to the previous first Node.

Now:

```text
first
  |
  v
[B | next] ------> [A | null]
```

**Step 7: Increase the Stack size**

```js
return ++this.size;
```

We increase the size by one and return the updated value.

### Difference between ++size and size++

```js
let size = 5;

console.log(++size); // 6
console.log(size++); // 6
console.log(size);   // 7
```

- `++size`: Increases the value first, then returns the new value.
- `size++`: Returns the old value first, then increases it.

---

# 4. Understanding Push with Multiple Nodes

Let's execute:

```js
stack.push("A");
stack.push("B");
stack.push("C");
```

**After push("A"):**

```text
first
  |
  v
[A | null]
  ^
  |
last

size = 1
```

**After push("B"):**

```text
first
  |
  v
[B] ---> [A | null]
          ^
          |
         last

size = 2
```

**After push("C"):**

```text
first
  |
  v
[C] ---> [B] ---> [A | null]
                   ^
                   |
                  last

size = 3
```

Notice:

- `first` always points to the newest Node.
- `last` stays at the oldest Node.
- Every new Node points to the previous first Node.

---

# 5. Pop Method (Removal)

### Definition

The `pop()` method removes the Node at the top (beginning) of the Stack and returns its value.

### Code

```js
pop() {
    if (!this.first) return null;

    var temp = this.first;

    if (this.first === this.last) {
        this.last = null;
    }

    this.first = this.first.next;

    this.size--;

    return temp.value;
}
```

### Step-by-Step Explanation

**Step 1: Check if the Stack is empty**

```js
if (!this.first) return null;
```

If there is no first Node, there is nothing to remove.

So we return `null`.

**Step 2: Save the current first Node**

```js
var temp = this.first;
```

We save the current first Node because we will change the `first` reference, but we still need its value to return it later.

Example:

```text
first
  |
  v
[C] ---> [B] ---> [A]
```

After:

```js
var temp = this.first;
```

Both `temp` and `first` point to C.

**Step 3: Check if there is only one Node**

```js
if (this.first === this.last) {
    this.last = null;
}
```

The `===` operator checks whether both variables point to the same Node.

If `first === last`, it means the Stack contains only one Node.

Why?

Because in a Stack with one element, the first and last references point to the same Object.

Example:

```text
first
  |
  v
[A | null]
  ^
  |
last
```

When removing A, we must also set `last` to `null`.

Otherwise, `last` would still point to the old Node even though the Stack is empty.

**Step 4: Move first to the next Node**

```js
this.first = this.first.next;
```

We update `first` to point to the next Node.

Before:

```text
first
  |
  v
[C] ---> [B] ---> [A]
```

After:

```text
         first
           |
           v
[C]      [B] ---> [A]
```

C is no longer part of the Stack because `first` now points to B.

**Step 5: Decrease the size**

```js
this.size--;
```

We decrease the Stack size by one.

**Step 6: Return the removed value**

```js
return temp.value;
```

We return the value of the Node we saved before changing `first`.

Why `temp.value` instead of `this.first.value`?

Because `this.first` now points to B, while `temp` still points to the removed Node C.

Therefore:

```js
stack.pop(); // Returns "C"
```

---

# 6. Important Pop Cases

### Case 1: Empty Stack

```js
const stack = new Stack();

stack.pop(); // null
```

There is nothing to remove.

### Case 2: Stack with One Node

Before:

```text
first
  |
  v
[A | null]
  ^
  |
last

size = 1
```

After:

```js
stack.pop();
```

Result:

```js
{
    first: null,
    last: null,
    size: 0
}
```

### Case 3: Stack with Multiple Nodes

Before:

```text
first
  |
  v
[C] ---> [B] ---> [A]
                   ^
                   |
                  last

size = 3
```

After:

```js
stack.pop();
```

Result:

```text
first
  |
  v
[B] ---> [A]
          ^
          |
         last

size = 2
```

---

# 7. Understanding References (Very Important)

A Reference is a way to access an Object in memory.

When we write:

```js
const node1 = new Node("A");
const node2 = node1;
```

We are NOT creating two separate Nodes.

Both variables point to the same Object.

```text
node1 --------\
               \
                ---> [A | null]
               /
node2 --------/
```

Therefore:

```js
node2.value = "B";

console.log(node1.value); // B
```

Why?

Because both variables refer to the same Object.

This is exactly why `temp` works in our Stack implementation.

```js
var temp = this.first;
```

It saves a reference to the existing Node, not a new copy of it.

---

# 8. Complete Stack Implementation

```js
class Node {
    constructor(value) {
        this.value = value;
        this.next = null;
    }
}

class Stack {
    constructor() {
        this.first = null;
        this.last = null;
        this.size = 0;
    }

    push(val) {
        var newNode = new Node(val);

        if (!this.first) {
            this.first = newNode;
            this.last = newNode;
        } else {
            var temp = this.first;

            this.first = newNode;
            this.first.next = temp;
        }

        return ++this.size;
    }

    pop() {
        if (!this.first) return null;

        var temp = this.first;

        if (this.first === this.last) {
            this.last = null;
        }

        this.first = this.first.next;

        this.size--;

        return temp.value;
    }
}

// Creating a new Stack
const stck = new Stack();

// Adding elements
stck.push("value1");
stck.push("value2");
stck.push("value3");

// Inspecting the Stack
console.log(stck.first);
console.log(stck.last);
console.log(stck.size); // 3

// Adding another element
stck.push("value4");

// Removing the top element
console.log(stck.pop()); // value4
console.log(stck.size);  // 3
```

### Final Stack Structure

After the first three push operations:

```text
first
  |
  v
value3 ---> value2 ---> value1 ---> null
                              ^
                              |
                             last

size = 3
```

---

# 9. Big O Notation

## Definition

Big O Notation describes how the number of operations of an algorithm grows as the input size increases.

It helps us understand and compare algorithm efficiency.

It does not necessarily measure the actual execution time in seconds.

### Common Big O Complexities

| Big O | Name | Meaning |
|---|---|---|
| O(1) | Constant | The number of operations stays constant. |
| O(log n) | Logarithmic | The operations grow slowly as input increases. |
| O(n) | Linear | The operations grow proportionally to input size. |
| O(n log n) | Linearithmic | Common in efficient sorting algorithms. |
| O(n²) | Quadratic | Operations grow approximately with the square of input size. |
| O(2ⁿ) | Exponential | Operations grow very rapidly. |

## Understanding Big O with Examples

### O(1) - Constant Time

The number of operations does not depend on the size of the input.

```js
function getFirst(arr) {
    return arr[0];
}
```

Whether the Array contains 10 or 1,000,000 elements, we access the first element directly.

### O(n) - Linear Time

The number of operations increases with the input size.

```js
function printAll(arr) {
    for (let i = 0; i < arr.length; i++) {
        console.log(arr[i]);
    }
}
```

If we have 10 elements, we loop 10 times.

If we have 100 elements, we loop 100 times.

### O(n²) - Quadratic Time

A nested loop where each element is compared with every other element.

```js
function printPairs(arr) {
    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr.length; j++) {
            console.log(arr[i], arr[j]);
        }
    }
}
```

If we have 5 elements, we perform 25 iterations.

If we have 10 elements, we perform 100 iterations.

---

# 10. Big O of Stack Methods

| Operation | Big O | Explanation |
|---|---|---|
| Insertion (push) | O(1) | We add directly at the top. |
| Removal (pop) | O(1) | We remove directly from the top. |
| Searching | O(n) | We may need to check every Node. |
| Access | O(n) | We must traverse the Nodes to reach a specific position. |

### Why is push() O(1)?

```js
push(val) {
    const newNode = new Node(val);

    // Change a few references
    // Update the size
}
```

We only create a Node and update a few references.

We don't need to loop through the existing Nodes.

Therefore, the number of operations stays constant regardless of Stack size.

### Why is pop() O(1)?

```js
this.first = this.first.next;
```

We simply move `first` to the next Node.

We don't need to traverse the entire Linked List.

Therefore, O(1).

### Why is Searching O(n)?

To find a specific value, we may need to visit every Node.

Example:

```text
value5 ---> value4 ---> value3 ---> value2 ---> value1
```

If we search for `value1`, we may need to check all five Nodes.

Therefore, O(n).

### Why is Access O(n)?

Unlike Arrays, Linked Lists don't provide direct access using indexes.

For example:

```js
arr[3]; // Direct access in O(1)
```

But in a Linked List, we must start from `first` and follow `next` until we reach the required position.

Therefore, O(n).

---

# 11. Array vs Linked List

Both are Data Structures, but they store and access data differently.

### Array

An Array stores elements in indexed positions.

```js
const arr = ["A", "B", "C", "D"];

console.log(arr[2]); // C
```

We can access elements directly using their indexes.

### Linked List

A Linked List consists of Nodes connected through references.

```text
[A] ---> [B] ---> [C] ---> [D]
```

We must traverse the Nodes to reach a specific position.

### Comparison

| Operation | Array | Singly Linked List |
|---|---|---|
| Access by index | O(1) | O(n) |
| Search | O(n) | O(n) |
| Insert at beginning | O(n) | O(1) |
| Remove from beginning | O(n) | O(1) |
| Insert at end | O(1)* | O(1)** |
| Remove from end | O(1)*** | O(n) |

*Array push is amortized O(1), with occasional O(n) resizing.

**Linked List insertion at the end is O(1) when we maintain a `last` reference.

***Array pop is O(1) when removing the last element.

### Why did we use Linked List to implement our Stack?

Because a Stack mainly needs two operations:

- Adding elements.
- Removing elements.

Using a Linked List and performing both operations at the beginning gives us O(1) for both operations.

We don't need to shift the other elements.

**Important Note:**

A Stack can also be implemented using an Array. Linked List is not the only way to implement it.

---

# 12. Final Important Notes

- OOP helps organize code into Objects containing properties and methods.
- A Class is a template used to create Objects.
- An Object is an instance of a Class.
- A Constructor initializes a new Object.
- `this` refers to the current Object.
- Class methods are shared through the prototype.
- A Node stores a value and a reference to the next Node.
- A Linked List is a collection of connected Nodes.
- A Stack follows the LIFO principle.
- `push()` adds an element to the top.
- `pop()` removes and returns the top element.
- `first` points to the top of our Stack.
- `last` points to the bottom of our Stack.
- `temp` saves a reference before changing another reference.
- `null` means there is no referenced Node.
- Big O describes how algorithm operations grow as input size increases.
- O(1) means constant time complexity.
- O(n) means linear time complexity.
- Linked Lists provide O(1) insertion and removal at the beginning.

## Recommended Learning Order

1. Understand OOP (Class, Object, Constructor, this, Prototype).
2. Understand References and Objects in Memory.
3. Understand Linked Lists and Nodes.
4. Understand Stack (LIFO).
5. Implement push() and pop() yourself.
6. Understand Big O and compare different Data Structures.