# Class
## defination 
you can think of class like it's a blueprint or schema for objectes not a real object that allow us to follow same pattern of creing objectsat
` to create a Class we use keyword ---> Class nameOfClass {}`

## constructor
In JavaScript, a constructor gets called when an object is created using the new keyword. The purpose of a constructor is to create a new object and set its values for any existing object properties

------
is a special method in Class which is implented automatically when creating a new obj use `new`
`why use it ?`--> to insert data of obj

# objects
An object is an instance of a class. Now with the help of the house class we can construct a house. We can construct multiple houses with the help of same house class.

# 4 main principles in OOP
OOP has four main principles that help us design better, reusable, and organized classes.

1. Abstraction

Definition: Hiding unnecessary implementation details and showing only the important features to the user.

Focuses on What an object does, not How it does it.

Makes code easier to use and understand.

Example: A user clicks takePhoto() without knowing how the camera works internally.

2. Encapsulation

Definition: Keeping data and methods protected inside a class and controlling how they can be accessed or modified.

Prevents direct access to internal data.

Protects data from accidental changes.

JavaScript uses # to create private fields and methods.

Example:

class BankAccount {
  #balance = 1000;

  deposit(amount) {
    if (amount > 0) {
      this.#balance += amount;
    }
  }

  getBalance() {
    return this.#balance;
  }
}

3. Inheritance

Definition: Allowing a child class to inherit properties and methods from a parent class.

Helps reuse existing code.

Reduces code duplication.

JavaScript uses extends to create inheritance.

super() calls the parent constructor.

Example:

class User {
  login() {
    console.log("User logged in");
  }
}

class Admin extends User {
  deleteUser() {
    console.log("User deleted");
  }
}

4. Polymorphism

Definition: Allowing different classes to have methods with the same name but different behaviors.

Makes code more flexible.

A child class can override a method inherited from its parent.

This is called Method Overriding.

Example:

class User {
  login() {
    console.log("User login process");
  }
}

class Admin extends User {
  login() {
    console.log("Admin login process");
  }
}

The login() method behaves differently depending on the object that calls it.

Quick Summary

Principle

Main Idea

Purpose

Abstraction

Hide unnecessary details

Simplify usage

Encapsulation

Protect internal data

Control access

Inheritance

Reuse properties and methods

Reduce duplication

Polymorphism

Same method, different behavior

Increase flexibility

Abstraction vs Encapsulation

These two concepts are related but different:

Abstraction: Hides implementation details and shows essential features.

Encapsulation: Protects internal data and controls access to it.

Remember: The four principles help us build code that is easier to maintain, reuse, and extend.

# OOP – Classes, Constructors & The Four Principles

## 1. Constructor

A `constructor` is a special method inside a class that runs automatically when we create a new object using `new`.

**Main purpose:**
- Initialize an object.
- Receive values when creating an object.
- Set initial properties.

Example:

```javascript
class User {
  constructor(username, email) {
    this.username = username;
    this.email = email;
  }
}

const user1 = new User("Ahmed", "ahmed@gmail.com");
```

### When Do We Need a Constructor?

- Use it when you need to receive data or initialize properties when creating an object.
- You don't need to write it if you have nothing to initialize.
- JavaScript provides a default constructor automatically if you don't write one.

## 2. The `this` Keyword

`this` refers to the current object.

```javascript
class User {
  constructor(username) {
    this.username = username;
  }
}
```

When creating an object, `this` refers to that specific object.

## 3. Instance, Static & Prototype Properties

### Instance Properties

Properties created using `this` inside a constructor.

- Every object has its own independent values.
- Changing one object's property does not affect other objects.

```javascript
class User {
  constructor(name) {
    this.name = name;
    this.role = "user";
  }
}
```

### Static Properties

Properties that belong to the class itself, not individual objects.

- Access them using the class name.
- They are shared class-level properties.

```javascript
class User {
  static platformName = "My Platform";
}

console.log(User.platformName);
```

### Prototype Properties

Properties and methods stored on the class prototype.

- Objects can access them through the Prototype Chain.
- They can be shared between objects.
- Assigning a property directly to an object creates its own property instead of changing the prototype property. This is called **Property Shadowing**.

```javascript
User.prototype.role = "user";
`In Short : when you want to access method or data from obj that created from class it search in obj data if not found search for it in prototype that is shared between all obj from the same class and editing it in one edit obj it in all objedit `
```

### Quick Comparison

| Type | Belongs To | Main Purpose |
|---|---|---|
| Instance | Object | Individual data |
| Static | Class | Shared class-level data |
| Prototype | Prototype | Shared methods and properties |

---
# Prototype Chain & Property Shadowing


## 1. Prototype Chain

When we access a property or method from an object, JavaScript searches for it in the following order:

1. Inside the object itself (Own Properties).
2. Inside its prototype.
3. Inside the prototype's prototype.
4. Continues until it finds the property or reaches `null`.

**Example:**

```javascript
class User {
  login() {
    console.log("Login");
  }
}

const user1 = new User();
const user2 = new User();

console.log(user1.login === user2.login); // true
```

**Important:**
- Class methods are stored in `User.prototype`.
- Objects share access to these methods through the Prototype Chain.
- This saves memory because JavaScript does not create a separate method for every object.

## 2. Property Shadowing

**Definition:** When an object has its own property with the same name as a property in its prototype, the object's own property takes priority.

**Example:**

```javascript
User.prototype.role = "user";

const user1 = new User();
const user2 = new User();

user1.role = "admin";

console.log(user1.role); // admin
console.log(user2.role); // user

console.log(User.prototype.role); // user
```

What happened?

- `user1.role = "admin"` creates a new own property inside `user1`.
- It does not change the prototype property.
- `user1` now uses its own property instead of the prototype property.
- `user2` still gets the value from the prototype.

## 3. Modifying the Prototype Directly

When we modify the prototype itself:

```javascript
User.prototype.role = "admin";
```

All objects that do not have their own `role` property will access the updated value.

**Example:**

```javascript
console.log(user1.role); // admin (own property)
console.log(user2.role); // admin (from prototype)
```

## Quick Comparison

| Operation | Result |
|---|---|
| `user1.role = "admin"` | Changes or creates a property inside user1 only |
| `User.prototype.role = "admin"` | Changes the shared prototype property |
| `user1.role` | Searches user1 first, then its prototype |

## Key Takeaways


- JavaScript searches the object first, then follows the Prototype Chain.
- Class methods are shared through the class prototype.
- Property Shadowing happens when an object's own property takes priority over a prototype property.
- Modifying an object does not automatically modify its prototype.
- Modifying the prototype affects all objects that access that property through the prototype.

**Remember:**

`user1.role = "admin"` ≠ `User.prototype.role = "admin"`


# Getter & Setter
# JavaScript — Getters & Setters

## 1. Getters

A **Getter** is a function inside a class, but we use it like a normal property instead of calling it with `()`.

```javascript
class User {
    constructor(password) {
        this._password = password;
    }

    get password() {
        return this._password;
    }
}

const user = new User("123456");

console.log(user.password); // 123456
```

### How does it work?

1. Create a Getter using the `get` keyword.
2. Give it a property name, such as `password`.
3. When we access `user.password`, the Getter runs automatically.
4. It can perform operations before returning the value.

**Note:** JavaScript does not automatically connect `password` with `_password`. We create this connection ourselves inside the Getter.

## 2. Setters

A **Setter** is a function inside a class that allows us to change a property's value.

We use it like a normal property assignment instead of calling it with `()`.

```javascript
class User {
    constructor(password) {
        this._password = password;
    }

    set password(newPassword) {
        this._password = newPassword;
    }
}

const user = new User("123456");

user.password = "newPassword";
```

### How does it work?

1. Create a Setter using the `set` keyword.
2. Give it a property name.
3. It receives the new value through a parameter.
4. When we write `user.password = "newPassword"`, the Setter runs automatically.
5. We can validate or modify the value before saving it.

**Note:** A Setter accepts only one parameter.

## Why use  Setter or Getter
- as we said above getter and setter are a functions that called like a propery that allow us to do any thing before return the value like when user want to get user.email using getter we can decorate it or any thing without make a dev call separete function and the same with setter means we can use setter to avoid add empty string as and email when update it (validation) 
- user.password ---> getter in case you have write it
- user.pssword = 100 --> setter in case you have write it

## 3. Why do we use `_password`?

We use `_password` to store the actual value.

This helps us avoid calling the same Getter or Setter repeatedly (Infinite Recursion).

```javascript
// Incorrect
set password(newPassword) {
    this.password = newPassword;
}

// Correct
set password(newPassword) {
    this._password = newPassword;
}
```

**Important:** The underscore (`_`) is just a naming convention. It does not make the property private.

## 4. Getters vs Setters

| Getter | Setter |
|---|---|
| Reads a property | Updates a property |
| Uses `get` | Uses `set` |
| No parameters | One parameter |
| Returns a value | Usually does not return a value |
| `user.password` | `user.password = "123"` |

---

# Assignment — User Class

**Level:** Beginner

### Part 1 — Constructor

Create a class called `User` with:

- `username`
- `email`
- `password`

Store the password inside `_password`.

### Part 2 — Getter

Create a Getter called `password`:

- Return the value of `_password`.
- Print `"Getting password..."` before returning it.

### Part 3 — Setter

Create a Setter called `password`:

- Accept a parameter called `newPassword`.
- Check if its length is at least 8 characters.
- If it is shorter than 8 characters, print:

  `"Password must be at least 8 characters!"`

- Do not update the old password if the new password is invalid.
- Otherwise, save the new password inside `_password`.

### Part 4 — Testing

Test your class using this code:

```javascript
const user1 = new User(
    "Ahmed",
    "ahmed@example.com",
    "12345678"
);

// Test Getter
console.log(user1.password);

// Test Setter (Invalid)
user1.password = "123";

// Test Setter (Valid)
user1.password = "NewPassword123";

// Test Getter Again
console.log(user1.password);
```

## Bonus Challenge

Create a Getter and Setter for `username`:

- The Getter returns the username.
- The Setter prevents setting an empty username.
- Print an error message if the username is empty.

### Rules

- Use `get` and `set`, not regular methods.
- Do not use `this.password` to store the value inside the Setter.
- Try to solve the assignment without looking at a solution.


# Part 1: Understanding `this` in JavaScript

## 1. What is `this`?

`this` is a reference to an object.

The most important rule:

**The value of `this` usually depends on how a function is called, not where it is defined.**

---

## 2. `this` Inside an Object Method

When calling a method using an object, `this` refers to the object before the dot (`.`).

```javascript
const user = {
    name: "Ahmed",

    sayHello() {
        console.log(this.name);
    }
};

user.sayHello(); // Ahmed
```

Here, `this` refers to the `user` object.

### Using the Same Method in Different Objects

```javascript
const user1 = {
    name: "Ahmed",

    sayName() {
        console.log(this.name);
    }
};

const user2 = {
    name: "Mohamed",
    sayName: user1.sayName
};

user1.sayName(); // Ahmed
user2.sayName(); // Mohamed
```

**Why?**

Because `this` depends on how the function is called.

- `user1.sayName()` → `this` refers to `user1`.
- `user2.sayName()` → `this` refers to `user2`.

The same function can have different `this` values.

---

## 3. What Happens When We Detach a Method?

When we store an object method in a separate variable, it loses its object call context.

```javascript
const user = {
    name: "Ahmed",

    sayName() {
        console.log(this.name);
    }
};

const myFunction = user.sayName;

myFunction();
```

**Result:** In strict mode, `this` is `undefined`.

Accessing `this.name` will cause a TypeError.

**Why?**

Because we called the function independently:

```javascript
myFunction();
```

There is no object before the dot to determine `this`.

> Important: Being defined inside an object does not permanently bind a function to that object.

---

## 4. `this` Inside a Class

The same rules apply to class methods.

```javascript
class User {
    constructor(name) {
        this.name = name;
    }

    sayName() {
        console.log(this.name);
    }
}

const user1 = new User("Ahmed");

user1.sayName(); // Ahmed
```

- Inside the constructor, `this` refers to the newly created instance.
- Inside a class method, `this` refers to the instance that called the method.

### Important Example

```javascript
const user2 = new User("Mohamed");

user2.sayName(); // Mohamed
```

Each instance has its own data.

However, class methods are not automatically bound to their instances.

```javascript
const sayName = user1.sayName;

sayName(); // TypeError
```

The method was detached from the instance, so `this` is `undefined` in strict mode.

---

## 5. `this` Inside Arrow Functions

Arrow functions behave differently from regular functions.

**Arrow functions do not have their own `this`.**

Instead, they inherit `this` from their surrounding (lexical) scope.

This behavior is called **Lexical `this`**.

### Arrow Function as an Object Method

```javascript
const user = {
    name: "Ahmed",

    sayName: () => {
        console.log(this.name);
    }
};

user.sayName();
```

This does not print `"Ahmed"`.

**Why?**

The arrow function does not get `this` from the `user` object.

It uses `this` from its surrounding scope instead.

Therefore:

- Avoid using arrow functions as object methods when you need `this` to refer to the object.
- Use regular methods for this purpose.

### When Should We Use Arrow Functions with `this`?

Arrow functions are useful inside callbacks when we want to preserve the surrounding `this`.

Example:

```javascript
class User {
    constructor(name) {
        this.name = name;
    }

    sayNameLater() {
        setTimeout(() => {
            console.log(this.name);
        }, 1000);
    }
}

const user1 = new User("Ahmed");

user1.sayNameLater(); // Ahmed (after 1 second)
```

**Why does this work?**

1. `sayNameLater()` is called through `user1`.
2. Therefore, `this` inside `sayNameLater()` refers to `user1`.
3. The arrow function does not have its own `this`.
4. It inherits `this` from the surrounding method.

### What If We Use a Regular Function?

```javascript
class User {
    constructor(name) {
        this.name = name;
    }

    sayNameLater() {
        setTimeout(function () {
            console.log(this.name);
        }, 1000);
    }
}
```

The callback is a regular function called independently by the timer.

It does not automatically receive the class instance as `this`.

In strict mode, `this` will be `undefined`.

---

## 6. `this` Inside Nested Functions

The same problem can happen with normal nested functions.

```javascript
const user = {
    name: "Ahmed",

    sayName() {
        function innerFunction() {
            console.log(this.name);
        }

        innerFunction();
    }
};

user.sayName();
```

Here:

- `this` inside `sayName()` refers to `user`.
- `innerFunction()` is called independently.
- Therefore, `this` inside `innerFunction()` is `undefined` in strict mode.

### Solution: Use an Arrow Function

```javascript
const user = {
    name: "Ahmed",

    sayName() {
        const innerFunction = () => {
            console.log(this.name);
        };

        innerFunction();
    }
};

user.sayName(); // Ahmed
```

The arrow function inherits `this` from `sayName()`.

---

## 7. Quick Comparison

| Situation | Value of `this` |
|---|---|
| `user.sayName()` | `user` |
| `user2.sayName()` | `user2` |
| Detached regular method | `undefined` in strict mode |
| Arrow function | Inherited from surrounding scope |
| Class constructor called with `new` | Newly created instance |
| Class method called through an instance | Calling instance |

---

## 8. Important Rules to Remember

1. Regular functions get `this` based on how they are called.
2. Arrow functions do not have their own `this`.
3. Arrow functions inherit `this` from their surrounding scope.
4. Detaching a regular method can cause it to lose its original `this` context.
5. Class methods are not automatically bound to their instances.
6. Use arrow functions for callbacks when you want to preserve the surrounding `this`.

---

# Assignment 1: User Management System

Create a class called `User` with the following requirements:

### Requirements

1. The constructor should accept `name` and `email`.
2. Create a method called `introduce()` that prints the user's name and email using `this`.
3. Create a method called `changeName(newName)` to update the user's name.
4. Create a method called `delayedIntroduction()` that uses `setTimeout` to print the user's information after one second.
5. Create a method called `introduceWithCallback()` that contains a nested function to print the user's name. Make sure to use `this` correctly.

### Challenges

**Challenge 1:**

Create two different users and call the same method on both. Make sure `this` refers to the correct instance.

**Challenge 2:**

Store the `introduce` method in a separate variable and call it. Observe the problem and explain why it happens.

**Challenge 3:**

Fix the previous problem using `bind()`, even if you have not studied it in detail yet.

### Submission

Submit:

- The complete code.
- The expected output.
- An explanation of how `this` works inside each method.

**Goal:** Learn to predict the value of `this` before running the code.


# JavaScript OOP — Advanced Topics

# Part 2: Controlling `this` — call(), apply(), and bind()

## 1. Why Do We Need These Methods?

As we learned, the value of `this` in regular functions depends on how the function is called.

Sometimes, we want to manually control the value of `this`.

JavaScript provides three methods:

- `call()`
- `apply()`
- `bind()`

All three allow us to specify the value of `this`.

---

## 2. call()

The `call()` method calls a function immediately and allows us to specify its `this` value.

### Syntax

```javascript
functionName.call(thisArg, arg1, arg2, ...);
```

### Example

```javascript
function introduce(city, country) {
    console.log(
        `My name is ${this.name}, I live in ${city}, ${country}`
    );
}

const user = {
    name: "Ahmed"
};

introduce.call(user, "Cairo", "Egypt");
```

Output:

```text
My name is Ahmed, I live in Cairo, Egypt
```

Here:

- `this` refers to `user`.
- `"Cairo"` and `"Egypt"` are normal function arguments.
- The function executes immediately.

### Using call() to Borrow Methods

```javascript
const user1 = {
    name: "Ahmed",

    introduce() {
        console.log(`Hello, I'm ${this.name}`);
    }
};

const user2 = {
    name: "Mohamed"
};

user1.introduce.call(user2);
```

Output:

```text
Hello, I'm Mohamed
```

We borrowed a method from `user1` and executed it with `user2` as `this`.

---

## 3. apply()

`apply()` works almost like `call()`.

The main difference is how we pass arguments.

### Syntax

```javascript
functionName.apply(thisArg, [arg1, arg2, ...]);
```

### Example

```javascript
function introduce(city, country) {
    console.log(
        `My name is ${this.name}, I live in ${city}, ${country}`
    );
}

const user = {
    name: "Ahmed"
};

introduce.apply(user, ["Cairo", "Egypt"]);
```

Output:

```text
My name is Ahmed, I live in Cairo, Egypt
```

**Difference:**

- `call()` receives arguments separately.
- `apply()` receives arguments inside an array (or another array-like object).

---

## 4. bind()

Unlike `call()` and `apply()`, `bind()` does not execute the function immediately.

Instead, it returns a new function with a permanently bound `this` value.

### Syntax

```javascript
const newFunction = functionName.bind(thisArg, arg1, arg2);
```

### Example

```javascript
const user = {
    name: "Ahmed",

    introduce() {
        console.log(`Hello, I'm ${this.name}`);
    }
};

const detachedMethod = user.introduce.bind(user);

detachedMethod(); // Hello, I'm Ahmed
```

Even though we call the function independently, `this` still refers to `user`.

### bind() with Partial Arguments

We can also provide some arguments when binding the function.

```javascript
function introduce(city, country) {
    console.log(`${this.name} lives in ${city}, ${country}`);
}

const user = {
    name: "Ahmed"
};

const boundFunction = introduce.bind(user, "Cairo");

boundFunction("Egypt");
```

Output:

```text
Ahmed lives in Cairo, Egypt
```

The first argument is already provided, and the remaining argument is passed when calling the new function.

---

## 5. Comparison

| Method | Executes Immediately? | Arguments |
|---|---|---|
| call() | Yes | Separate arguments |
| apply() | Yes | Array or array-like object |
| bind() | No | Separate arguments |

## 6. Important Notes

- `call()` and `apply()` execute the original function with a chosen `this`.
- `bind()` creates a new function.
- Binding a function does not change the original function.
- Calling `bind()` again on an already bound function does not replace its original `this`.
- Arrow functions have lexical `this`; `call()`, `apply()`, and `bind()` cannot change it.

### Example: Arrow Function

```javascript
const user = {
    name: "Ahmed"
};

const sayName = () => {
    console.log(this.name);
};

sayName.call(user);
```

This does not make `this` refer to `user`, because arrow functions do not have their own `this`.

---

## Simple English Notes

- `call()` executes a function with a specified `this` and separate arguments.
- `apply()` executes a function with a specified `this` and an array of arguments.
- `bind()` returns a new function with a fixed `this`.
- `call()` and `apply()` execute immediately.
- `bind()` does not execute immediately.
- These methods cannot change the lexical `this` of arrow functions.

## Assignment 2: Employee Methods

Create two objects:

```javascript
const employee1 = {
    name: "Ahmed",
    salary: 5000
};

const employee2 = {
    name: "Mohamed",
    salary: 7000
};
```

Requirements:

1. Create a function called `showDetails()` that prints the employee's name and salary using `this`.
2. Use `call()` to execute it for both employees.
3. Use `apply()` to execute it for both employees.
4. Create a function called `calculateBonus(percentage)` that calculates a bonus based on the employee's salary.
5. Use `bind()` to create a new function for each employee.
6. Store one of the bound functions in a variable and call it later.

Challenge:

Create a function that accepts an employee object and returns a bound version of `showDetails()`.

---

# Part 3: Static Properties and Methods

## 1. What Are Static Members?

Static properties and methods belong to the class itself, not to individual instances.

We define them using the `static` keyword.

### Example: Static Property

```javascript
class User {
    static role = "Member";

    constructor(name) {
        this.name = name;
    }
}

console.log(User.role); // Member

const user1 = new User("Ahmed");

console.log(user1.name); // Ahmed
console.log(user1.role); // undefined
```

Notice:

- `role` belongs to the `User` class.
- `name` belongs to each instance.
- We access static properties through the class name.

---

## 2. Static Methods

Static methods also belong to the class itself.

```javascript
class MathHelper {
    static add(a, b) {
        return a + b;
    }
}

console.log(MathHelper.add(5, 10)); // 15
```

We don't need to create an instance to call a static method.

Incorrect:

```javascript
const helper = new MathHelper();

helper.add(5, 10); // TypeError
```

---

## 3. Using Static Methods for Utility Functions

Static methods are useful when an operation does not depend on a specific instance.

```javascript
class User {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    static isAdult(age) {
        return age >= 18;
    }
}

console.log(User.isAdult(20)); // true
console.log(User.isAdult(15)); // false
```

The method does not need a specific user instance.

---

## 4. Static Methods and this

Inside a static method, `this` normally refers to the class constructor through which the method was called.

```javascript
class User {
    static role = "Member";

    static showRole() {
        console.log(this.role);
    }
}

User.showRole(); // Member
```

### Static Inheritance

Static members can be inherited by subclasses.

```javascript
class User {
    static role = "Member";

    static showRole() {
        console.log(this.role);
    }
}

class Admin extends User {
    static role = "Admin";
}

User.showRole();  // Member
Admin.showRole(); // Admin
```

Why?

Because static methods are inherited through the constructor's prototype chain, and `this` refers to the class used to call the method.

---

## 5. Static Properties vs Instance Properties

| Static Member | Instance Member |
|---|---|
| Belongs to the class | Belongs to an instance |
| Accessed through the class | Accessed through an instance |
| Shared at class level | Each instance has its own properties |
| Defined using static | Usually initialized in constructor |

Important: A static property is not automatically shared as an ordinary property among instances.

---

## 6. Practical Example: Counting Instances

```javascript
class User {
    static count = 0;

    constructor(name) {
        this.name = name;
        User.count++;
    }

    static getCount() {
        return User.count;
    }
}

const user1 = new User("Ahmed");
const user2 = new User("Mohamed");
const user3 = new User("Ali");

console.log(User.getCount()); // 3
```

The static property keeps track of the number of created users.

---

## Simple English Notes

- Static members belong to the class itself.
- Static properties are accessed using the class name.
- Static methods can be called without creating an instance.
- Instances do not automatically have access to static members.
- Static methods can use `this`, which refers to the class used to call them.
- Static members can be inherited by subclasses.

## Assignment 3: Bank System

Create a class called `BankAccount`.

Requirements:

1. Add a static property called `bankName`.
2. Add a static property called `totalAccounts`.
3. Increase `totalAccounts` whenever a new account is created.
4. Each instance should have `owner` and `balance`.
5. Create a static method called `getTotalAccounts()`.
6. Create a static method called `changeBankName(newName)`.
7. Create a regular method called `showDetails()`.

Challenges:

- Create three accounts and check the total.
- Create a subclass called `SavingsAccount`.
- Give the subclass its own static `accountType`.
- Check which static properties and methods it inherits.

---

# Part 4: Inheritance — extends and super()

## 1. What Is Inheritance?

Inheritance allows one class to reuse and extend the functionality of another class.

The original class is called the **Parent Class** or **Base Class**.

The class that inherits from it is called the **Child Class** or **Derived Class**.

### Example

```javascript
class Animal {
    constructor(name) {
        this.name = name;
    }

    eat() {
        console.log(`${this.name} is eating`);
    }
}

class Dog extends Animal {
    bark() {
        console.log(`${this.name} is barking`);
    }
}

const dog = new Dog("Max");

dog.eat();  // Max is eating
dog.bark(); // Max is barking
```

The `Dog` class inherits the constructor and methods from `Animal`.

---

## 2. What Does extends Do?

The `extends` keyword establishes inheritance between two classes.

It allows the child class to inherit accessible methods and static members from the parent class.

It also establishes the prototype relationship between their instances.

```javascript
class Parent {}

class Child extends Parent {}
```

Conceptually:

- `Child.prototype` inherits from `Parent.prototype`.
- `Child` inherits static members from `Parent`.

---

## 3. super()

The `super()` function calls the parent class constructor.

When a child class defines its own constructor, it must call `super()` before using `this`.

```javascript
class Animal {
    constructor(name) {
        this.name = name;
    }
}

class Dog extends Animal {
    constructor(name, breed) {
        super(name);

        this.breed = breed;
    }
}

const dog = new Dog("Max", "German Shepherd");

console.log(dog.name);  // Max
console.log(dog.breed); // German Shepherd
```

What happened?

1. `new Dog()` starts creating a new instance.
2. `super(name)` calls the `Animal` constructor.
3. The parent constructor initializes `name`.
4. The child constructor initializes `breed`.

### Important Rule

In a derived class constructor, you cannot access `this` before calling `super()`.

Incorrect:

```javascript
class Dog extends Animal {
    constructor(name, breed) {
        this.breed = breed;
        super(name);
    }
}
```

This causes a ReferenceError.

---

## 4. Do We Always Need super()?

No.

If a child class does not define its own constructor, JavaScript provides a default derived constructor that forwards the arguments to the parent constructor.

```javascript
class Animal {
    constructor(name) {
        this.name = name;
    }
}

class Dog extends Animal {}

const dog = new Dog("Max");

console.log(dog.name); // Max
```

We only need to write a constructor when we need custom initialization.

---

## 5. super.method()

`super` can also be used to call a method from the parent class.

```javascript
class Animal {
    makeSound() {
        console.log("Some animal sound");
    }
}

class Dog extends Animal {
    makeSound() {
        super.makeSound();

        console.log("Woof!");
    }
}

const dog = new Dog();

dog.makeSound();
```

Output:

```text
Some animal sound
Woof!
```

This is useful when overriding a method but still needing the original parent behavior.

---

## 6. Method Overriding

A child class can provide its own implementation of a method inherited from the parent.

```javascript
class Animal {
    makeSound() {
        console.log("Animal makes a sound");
    }
}

class Dog extends Animal {
    makeSound() {
        console.log("Dog barks");
    }
}

const dog = new Dog();

dog.makeSound(); // Dog barks
```

The child method overrides the parent method for that instance.

---

## 7. Inheritance and Static Members

Static methods and properties can also be inherited.

```javascript
class User {
    static role = "User";

    static showRole() {
        console.log(this.role);
    }
}

class Admin extends User {
    static role = "Admin";
}

Admin.showRole(); // Admin
```

Remember that static methods belong to the class constructor, not its instances.

---

## 8. Multilevel Inheritance

A class can inherit from another child class.

```javascript
class Animal {
    eat() {
        console.log("Eating...");
    }
}

class Mammal extends Animal {
    walk() {
        console.log("Walking...");
    }
}

class Dog extends Mammal {
    bark() {
        console.log("Barking...");
    }
}

const dog = new Dog();

dog.eat();
dog.walk();
dog.bark();
```

`Dog` inherits methods from both `Mammal` and `Animal` through the prototype chain.

---

## Simple English Notes

- Inheritance allows a class to reuse and extend another class.
- `extends` creates a parent-child relationship.
- `super()` calls the parent constructor.
- In a derived constructor, `super()` must run before accessing `this`.
- `super.method()` calls a parent method.
- Method overriding allows a child class to replace inherited behavior.
- Static members can also be inherited.

## Assignment 4: University System

Create a parent class called `Person`.

Requirements:

1. Constructor accepts `name` and `age`.
2. Add a method called `introduce()`.

Create two child classes:

### Student

- Add a `studentId` property.
- Add a method called `study()`.
- Override `introduce()`.

### Teacher

- Add a `subject` property.
- Add a method called `teach()`.
- Override `introduce()`.
- Use `super.introduce()` inside the overridden method.

Challenges:

- Create multiple students and teachers.
- Create a third class called `TeachingAssistant` that extends `Student`.
- Make sure all constructors initialize the correct properties.

---

# Part 5: Polymorphism

## 1. What Is Polymorphism?

Polymorphism means "Many Forms".

In OOP, it allows different objects to respond to the same method call in different ways.

The same method name can produce different behaviors depending on the object.

---

## 2. Polymorphism Through Method Overriding

```javascript
class Animal {
    makeSound() {
        console.log("Some animal sound");
    }
}

class Dog extends Animal {
    makeSound() {
        console.log("Woof!");
    }
}

class Cat extends Animal {
    makeSound() {
        console.log("Meow!");
    }
}

const animals = [
    new Dog(),
    new Cat(),
    new Animal()
];

animals.forEach(animal => {
    animal.makeSound();
});
```

Output:

```text
Woof!
Meow!
Some animal sound
```

The same method call behaves differently depending on the actual object.

---

## 3. Why Is Polymorphism Useful?

Without polymorphism, we might write:

```javascript
function makeAnimalSound(animal) {
    if (animal instanceof Dog) {
        console.log("Woof!");
    } else if (animal instanceof Cat) {
        console.log("Meow!");
    }
}
```

This approach requires checking the object's type.

With polymorphism:

```javascript
function makeAnimalSound(animal) {
    animal.makeSound();
}
```

Now each object handles its own behavior.

This makes the code easier to extend and maintain.

---

## 4. Polymorphism Without Inheritance

JavaScript uses dynamic typing and does not require classes or inheritance to achieve polymorphic behavior.

Objects can be treated polymorphically if they support the same expected method.

```javascript
const dog = {
    makeSound() {
        console.log("Woof!");
    }
};

const robot = {
    makeSound() {
        console.log("Beep!");
    }
};

function playSound(object) {
    object.makeSound();
}

playSound(dog);
playSound(robot);
```

Both objects support `makeSound()`, even though they do not share a parent class.

This is an example of **duck typing**.

The idea:

"If an object behaves like what we need, we can use it."

---

## 5. Polymorphism in Real Projects

Imagine a payment system.

```javascript
class Payment {
    pay(amount) {
        throw new Error("pay() must be implemented");
    }
}

class CreditCardPayment extends Payment {
    pay(amount) {
        console.log(`Paid ${amount} using Credit Card`);
    }
}

class PayPalPayment extends Payment {
    pay(amount) {
        console.log(`Paid ${amount} using PayPal`);
    }
}

class CashPayment extends Payment {
    pay(amount) {
        console.log(`Paid ${amount} using Cash`);
    }
}

function checkout(paymentMethod, amount) {
    paymentMethod.pay(amount);
}
```

Usage:

```javascript
checkout(new CreditCardPayment(), 100);
checkout(new PayPalPayment(), 200);
checkout(new CashPayment(), 50);
```

The checkout function does not need to know how each payment method works.

It only expects an object with a `pay()` method.

---

## Simple English Notes

- Polymorphism means many forms.
- Different objects can respond differently to the same method call.
- Method overriding is a common way to achieve polymorphism.
- JavaScript also supports polymorphism through duck typing.
- Duck typing focuses on what an object can do, not its class.
- Polymorphism reduces the need for type-checking conditions.

## Assignment 5: Notification System

Create three classes:

- `EmailNotification`
- `SMSNotification`
- `PushNotification`

Each class should have a method called `send(message)`.

Each class should implement its own sending behavior.

Then:

1. Create a function called `notifyUser(notification, message)`.
2. Call `notification.send(message)` inside it.
3. Pass instances of all three classes to this function.
4. Make sure the function works without checking the object's class.

Challenge:

Create an object that is not an instance of any of these classes but still works with `notifyUser()`.

Explain why it works.

---

# Part 6: Advanced Encapsulation — Private Fields and Methods

## 1. What Is Encapsulation?

Encapsulation means keeping an object's internal data and implementation details protected from direct external access.

Instead of allowing anyone to change internal data directly, we provide controlled methods to interact with it.

JavaScript supports private class elements using `#`.

---

## 2. Private Fields

A private field starts with `#`.

```javascript
class User {
    #password;

    constructor(name, password) {
        this.name = name;
        this.#password = password;
    }
}

const user = new User("Ahmed", "secret123");

console.log(user.name); // Ahmed

console.log(user.#password); // SyntaxError
```

The private field can only be accessed inside the class body.

It cannot be accessed directly from outside.

### Important

Private fields are not just naming conventions.

Unlike `_password`, which is only a convention, `#password` is enforced by JavaScript.

---

## 3. Private Methods

We can also create private methods.

```javascript
class User {
    #password;

    constructor(password) {
        this.#password = password;
    }

    #validatePassword() {
        return this.#password.length >= 8;
    }

    checkPassword() {
        return this.#validatePassword();
    }
}

const user = new User("password123");

console.log(user.checkPassword()); // true
```

`#validatePassword()` is only accessible inside the class.

It is an implementation detail.

---

## 4. Getters and Setters with Private Fields

Getters and setters provide controlled access to private data.

```javascript
class User {
    #name;

    constructor(name) {
        this.#name = name;
    }

    get name() {
        return this.#name;
    }

    set name(newName) {
        if (newName.length < 3) {
            console.log("Name is too short");
            return;
        }

        this.#name = newName;
    }
}

const user = new User("Ahmed");

console.log(user.name); // Ahmed

user.name = "Ali";

console.log(user.name); // Ali
```

Notice:

- `#name` is private.
- `get name()` allows reading the value.
- `set name()` controls how the value changes.
- We use them like properties, not like regular method calls.

---

## 5. Private Static Members

Private fields and methods can also be static.

```javascript
class Database {
    static #connection = "Connected";

    static #checkConnection() {
        return this.#connection;
    }

    static getStatus() {
        return this.#checkConnection();
    }
}

console.log(Database.getStatus()); // Connected
```

The private static member belongs to the class itself and cannot be accessed outside it.

---

## 6. Important: Private Fields and Inheritance

Private fields are not directly accessible from subclasses.

```javascript
class User {
    #password = "secret";

    showPassword() {
        console.log(this.#password);
    }
}

class Admin extends User {
    showAdminData() {
        // console.log(this.#password); // SyntaxError
    }
}
```

The child class cannot directly access the parent's private field.

However, it can use public or protected-by-convention methods provided by the parent class.

JavaScript does not have a built-in `protected` keyword for class fields.

---

## 7. A Practical Example: Bank Account

```javascript
class BankAccount {
    #balance = 0;

    constructor(owner) {
        this.owner = owner;
    }

    get balance() {
        return this.#balance;
    }

    deposit(amount) {
        if (amount <= 0) {
            throw new Error("Amount must be positive");
        }

        this.#balance += amount;
    }

    withdraw(amount) {
        if (amount <= 0 || amount > this.#balance) {
            throw new Error("Invalid withdrawal");
        }

        this.#balance -= amount;
    }
}

const account = new BankAccount("Ahmed");

account.deposit(1000);
account.withdraw(200);

console.log(account.balance); // 800
```

We cannot directly modify the balance:

```javascript
account.#balance = 5000; // SyntaxError
```

This prevents external code from bypassing the class's validation rules.

---

## 8. Important Security Note

Private fields protect data from direct access through normal JavaScript syntax.

They do not automatically provide complete application security.

For example, never store plaintext passwords in a real application.

Passwords should be hashed using a suitable password-hashing algorithm on the server.

Also, a getter that exposes a password is generally a bad security design.

---

## Simple English Notes

- Encapsulation protects internal data and implementation details.
- Private fields use the `#` prefix.
- Private methods also use `#`.
- Private elements can only be accessed inside their declaring class.
- Getters and setters provide controlled access to private fields.
- JavaScript does not have a built-in `protected` keyword.
- Private fields are not directly accessible from child classes.
- Encapsulation helps enforce validation and protect object state.

## Assignment 6: Secure User System

Create a class called `User`.

Requirements:

1. Add private fields `#email` and `#password`.
2. Create a getter for email.
3. Do not create a getter that exposes the password.
4. Create a private method called `#validatePassword()`.
5. Create a public method called `changePassword(newPassword)`.
6. Only update the password if it passes validation.
7. Create a public method called `checkPassword(password)` for demonstration purposes.

Challenge:

Create an `Admin` class that extends `User`.

Try accessing the private fields from `Admin` and explain why it does not work.

---

# Part 7: Abstraction and Composition vs Inheritance

## 1. What Is Abstraction?

Abstraction means exposing only the necessary functionality while hiding unnecessary implementation details.

The user of an object should understand what an operation does without needing to understand all the internal steps.

### Real-World Example

Think about a coffee machine.

You press a button to make coffee.

You do not need to know:

- How the water is heated.
- How pressure is generated.
- How the machine controls temperature.
- How the internal components work.

You only interact with a simple interface.

This is abstraction.

---

## 2. Abstraction in JavaScript

JavaScript does not have a built-in `abstract class` keyword like some other languages.

However, we can model abstraction using classes and public methods.

```javascript
class CoffeeMachine {
    makeCoffee() {
        this.#heatWater();
        this.#prepareCoffee();
        this.#pourCoffee();
    }

    #heatWater() {
        console.log("Heating water...");
    }

    #prepareCoffee() {
        console.log("Preparing coffee...");
    }

    #pourCoffee() {
        console.log("Pouring coffee...");
    }
}

const machine = new CoffeeMachine();

machine.makeCoffee();
```

The user only calls `makeCoffee()`.

The internal steps remain hidden.

This is abstraction through a simple public interface and private implementation details.

---

## 3. Simulating Abstract Classes

Sometimes, we want a parent class to require child classes to implement a particular method.

JavaScript does not enforce abstract methods automatically, but we can simulate this behavior.

```javascript
class Shape {
    calculateArea() {
        throw new Error(
            "calculateArea() must be implemented"
        );
    }
}

class Rectangle extends Shape {
    constructor(width, height) {
        super();

        this.width = width;
        this.height = height;
    }

    calculateArea() {
        return this.width * this.height;
    }
}

const rectangle = new Rectangle(10, 5);

console.log(rectangle.calculateArea()); // 50
```

If a child class does not implement `calculateArea()`, calling the inherited method throws an error.

This is a convention, not a built-in abstract class feature.

---

## 4. What Is Composition?

Composition means building complex objects by combining smaller objects or components.

Instead of inheriting everything from a parent class, an object contains other objects that provide specific functionality.

### Example

```javascript
const engine = {
    start() {
        console.log("Engine started");
    }
};

const musicSystem = {
    playMusic() {
        console.log("Music is playing");
    }
};

class Car {
    constructor() {
        this.engine = engine;
        this.musicSystem = musicSystem;
    }

    startCar() {
        this.engine.start();
    }

    playMusic() {
        this.musicSystem.playMusic();
    }
}

const car = new Car();

car.startCar();
car.playMusic();
```

The `Car` object is composed of smaller components.

It does not need to inherit from `Engine` or `MusicSystem`.

---

## 5. Composition vs Inheritance

### Inheritance

Inheritance represents an "is-a" relationship.

Example:

- Dog is an Animal.
- Admin is a User.
- Car is a Vehicle.

```javascript
class Animal {}

class Dog extends Animal {}
```

### Composition

Composition represents a "has-a" or "uses-a" relationship.

Example:

- Car has an Engine.
- User has a Logger.
- Computer has a Storage component.

```javascript
class Car {
    constructor(engine) {
        this.engine = engine;
    }
}
```

### Comparison

| Inheritance | Composition |
|---|---|
| Uses `extends` | Combines objects |
| Represents an "is-a" relationship | Often represents a "has-a" relationship |
| Creates a parent-child hierarchy | Creates flexible combinations |
| Can create tightly coupled hierarchies | Often makes components easier to replace |
| Useful for genuine shared behavior | Useful for reusable independent behavior |

---

## 6. Why Prefer Composition Sometimes?

Imagine a game with different characters.

Some characters can:

- Fly.
- Swim.
- Run.
- Attack.

Using inheritance alone can create complicated class hierarchies.

Composition allows us to combine behaviors independently.

```javascript
const canFly = {
    fly() {
        console.log("Flying...");
    }
};

const canSwim = {
    swim() {
        console.log("Swimming...");
    }
};

const canAttack = {
    attack() {
        console.log("Attacking...");
    }
};

class Character {
    constructor(name, abilities = []) {
        this.name = name;
        this.abilities = abilities;
    }
}

const bird = new Character("Bird", [canFly]);

const monster = new Character(
    "Monster",
    [canSwim, canAttack]
);

bird.abilities.forEach(ability => {
    Object.values(ability).forEach(method => method.call(bird));
});
```

The example demonstrates combining independent behaviors.

In real projects, we would usually create a cleaner interface for invoking these abilities.

---

## 7. When Should We Use Each?

Use inheritance when:

- There is a genuine parent-child relationship.
- Child classes share common behavior.
- The hierarchy is simple and meaningful.

Use composition when:

- You want to combine independent behaviors.
- Different objects need different capabilities.
- You want to avoid deep inheritance hierarchies.
- You need to replace or reuse components independently.

Neither approach is always better. Choose based on the relationship and design requirements.

---

## Simple English Notes

- Abstraction hides implementation details and exposes essential functionality.
- JavaScript does not have a built-in abstract class keyword.
- Abstract behavior can be simulated using methods that throw errors.
- Composition builds objects by combining smaller components.
- Inheritance represents an "is-a" relationship.
- Composition often represents a "has-a" relationship.
- Composition can reduce tight coupling and make behavior more flexible.

## Assignment 7: Smart Home System

Create a smart home system using composition.

Requirements:

1. Create an object called `light` with `turnOn()` and `turnOff()`.
2. Create an object called `securitySystem` with `activate()` and `deactivate()`.
3. Create an object called `thermostat` with `setTemperature()`.
4. Create a `SmartHome` class.
5. Inject these components into the `SmartHome` constructor.
6. Create public methods to control each component.

Challenge:

Create a `SmartHome` method called `leaveHome()` that turns off the lights and activates the security system.

Explain why composition is useful in this example.

---

# Part 8: Prototype and Object Methods

## 1. Understanding the Prototype Chain

Every JavaScript object has an internal link to another object called its prototype.

This link is often referred to as `[[Prototype]]`.

When we access a property:

1. JavaScript checks the object itself.
2. If the property does not exist, it checks the object's prototype.
3. It continues searching through the prototype chain.
4. If the property is not found, the result is `undefined`.

### Example

```javascript
const animal = {
    eat() {
        console.log("Eating...");
    }
};

const dog = Object.create(animal);

dog.bark = function () {
    console.log("Barking...");
};

dog.eat();  // Eating...
dog.bark(); // Barking...
```

`dog` does not own the `eat()` method.

JavaScript finds it in its prototype, which is `animal`.

---

## 2. Object.getPrototypeOf()

Returns the prototype of an object.

```javascript
const animal = {
    eat() {}
};

const dog = Object.create(animal);

console.log(Object.getPrototypeOf(dog) === animal); // true
```

This is the recommended way to inspect an object's prototype.

---

## 3. Object.setPrototypeOf()

Changes the prototype of an existing object.

```javascript
const animal = {
    eat() {
        console.log("Eating...");
    }
};

const dog = {};

Object.setPrototypeOf(dog, animal);

dog.eat(); // Eating...
```

Important:

Changing prototypes after object creation can negatively affect performance.

Prefer `Object.create()` or class-based inheritance when possible.

---

## 4. Object.create()

Creates a new object with a specified prototype.

```javascript
const userMethods = {
    introduce() {
        console.log(`Hello, I'm ${this.name}`);
    }
};

const user = Object.create(userMethods);

user.name = "Ahmed";

user.introduce(); // Hello, I'm Ahmed
```

The new object uses `userMethods` as its prototype.

---

## 5. Object.hasOwn()

Checks whether an object has a property directly on itself, not inherited from its prototype.

```javascript
const animal = {
    eat() {}
};

const dog = Object.create(animal);

dog.name = "Max";

console.log(Object.hasOwn(dog, "name")); // true
console.log(Object.hasOwn(dog, "eat"));  // false
```

This is useful for distinguishing own properties from inherited properties.

---

## 6. The in Operator

The `in` operator checks whether a property exists on an object or anywhere in its prototype chain.

```javascript
const animal = {
    eat() {}
};

const dog = Object.create(animal);

dog.name = "Max";

console.log("name" in dog); // true
console.log("eat" in dog);  // true
```

### Difference Between in and Object.hasOwn()

| Method | Checks Own Properties? | Checks Prototype Chain? |
|---|---|---|
| `Object.hasOwn()` | Yes | No |
| `in` | Yes | Yes |

---

## 7. Object.keys()

Returns an array containing an object's own enumerable string-keyed property names.

```javascript
const user = {
    name: "Ahmed",
    age: 20
};

console.log(Object.keys(user));

// ["name", "age"]
```

Inherited properties are not included.

---

## 8. Object.getOwnPropertyNames()

Returns all own string-keyed property names, including non-enumerable properties.

```javascript
const user = {
    name: "Ahmed"
};

Object.defineProperty(user, "id", {
    value: 1,
    enumerable: false
});

console.log(Object.keys(user)); 
// ["name"]

console.log(Object.getOwnPropertyNames(user));
// ["name", "id"]
```

---

## 9. Property Descriptors

JavaScript properties have internal characteristics called property descriptors.

These control how properties behave.

The main descriptor attributes are:

- `value`
- `writable`
- `enumerable`
- `configurable`
- `get`
- `set`

### writable

Controls whether the property's value can be changed through ordinary assignment.

### enumerable

Controls whether the property appears in operations such as `Object.keys()`.

### configurable

Controls whether the property can be deleted or its descriptor attributes can be changed.

---

## 10. Object.defineProperty()

Allows us to define a property and configure its descriptor attributes.

```javascript
const user = {};

Object.defineProperty(user, "name", {
    value: "Ahmed",
    writable: false,
    enumerable: true,
    configurable: false
});

console.log(user.name); // Ahmed
```

### writable: false

```javascript
user.name = "Mohamed";
```

The assignment does not change the value.

In strict mode, this assignment throws a TypeError.

### enumerable: false

```javascript
const user = {};

Object.defineProperty(user, "id", {
    value: 101,
    enumerable: false
});

console.log(Object.keys(user)); // []
console.log(user.id); // 101
```

The property exists, but it is not enumerable.

### configurable: false

The property cannot be deleted or reconfigured.

```javascript
const user = {};

Object.defineProperty(user, "id", {
    value: 101,
    configurable: false
});

delete user.id;

console.log(user.id); // 101
```

In strict mode, attempting to delete a non-configurable property throws a TypeError.

---

## 11. Object.getOwnPropertyDescriptor()

Returns the descriptor of an object's own property.

```javascript
const user = {
    name: "Ahmed"
};

console.log(
    Object.getOwnPropertyDescriptor(user, "name")
);
```

Typical result:

```javascript
{
    value: "Ahmed",
    writable: true,
    enumerable: true,
    configurable: true
}
```

---

## 12. instanceof

Checks whether a constructor's prototype appears in an object's prototype chain.

```javascript
class Animal {}

class Dog extends Animal {}

const dog = new Dog();

console.log(dog instanceof Dog);    // true
console.log(dog instanceof Animal); // true
console.log(dog instanceof Object); // true
```

It is useful for checking relationships between objects and constructor prototypes.

However, it does not reliably identify every kind of object across different JavaScript realms, such as objects created in different frames.

---

## 13. Prototype vs Own Properties

```javascript
class User {
    constructor(name) {
        this.name = name;
    }

    sayHello() {
        console.log("Hello");
    }
}

const user1 = new User("Ahmed");

console.log(Object.hasOwn(user1, "name"));     // true
console.log(Object.hasOwn(user1, "sayHello")); // false
```

- `name` is an own property of the instance.
- `sayHello()` is stored on `User.prototype`.

### Property Shadowing

```javascript
class User {}

User.prototype.role = "Member";

const user1 = new User();
const user2 = new User();

user1.role = "Admin";

console.log(user1.role); // Admin
console.log(user2.role); // Member
console.log(User.prototype.role); // Member
```

Assigning `user1.role` creates an own property that shadows the inherited property.

It does not change the prototype property.

---

## Simple English Notes

- Every object has an internal prototype link.
- JavaScript searches the prototype chain when a property is not found directly on an object.
- `Object.getPrototypeOf()` returns an object's prototype.
- `Object.setPrototypeOf()` changes an object's prototype.
- `Object.create()` creates an object with a specified prototype.
- `Object.hasOwn()` checks own properties only.
- `in` checks own and inherited properties.
- `Object.keys()` returns own enumerable string-keyed properties.
- Property descriptors control how properties behave.
- `Object.defineProperty()` defines a property with custom descriptors.
- `instanceof` checks whether a constructor's prototype exists in an object's prototype chain.

## Assignment 8: Product Prototype System

Create an object called `productMethods` containing:

- `getDetails()`
- `calculateDiscount(percentage)`

Create two products using `Object.create(productMethods)`.

Requirements:

1. Each product should have its own `name` and `price`.
2. Both products should inherit the methods.
3. Use `Object.hasOwn()` to check which properties belong directly to each product.
4. Use `in` to check inherited methods.
5. Use `Object.getPrototypeOf()` to inspect their prototypes.
6. Add a non-enumerable property called `internalId`.
7. Use `Object.getOwnPropertyDescriptor()` to inspect it.

Challenge:

Create a class-based version of the same system and compare both approaches.

---

# Part 9: Mixins and Advanced OOP Design

## 1. What Are Mixins?

A mixin is a technique for sharing reusable behavior between different classes or objects without requiring them to inherit from the same parent class.

JavaScript does not have a built-in `mixin` keyword.

We can implement mixins using object composition and object copying.

---

## 2. A Simple Mixin

```javascript
const canFly = {
    fly() {
        console.log(`${this.name} is flying`);
    }
};

const canSwim = {
    swim() {
        console.log(`${this.name} is swimming`);
    }
};

class Duck {
    constructor(name) {
        this.name = name;
    }
}

Object.assign(
    Duck.prototype,
    canFly,
    canSwim
);

const duck = new Duck("Donald");

duck.fly();
duck.swim();
```

The `Duck` class receives both behaviors.

It does not need to extend two different classes.

---

## 3. Mixins Using Class Factories

We can also create mixins as functions that receive a class and return an extended class.

```javascript
const CanFly = (Base) => class extends Base {
    fly() {
        console.log(`${this.name} is flying`);
    }
};

const CanSwim = (Base) => class extends Base {
    swim() {
        console.log(`${this.name} is swimming`);
    }
};

class Animal {
    constructor(name) {
        this.name = name;
    }
}

class Duck extends CanFly(CanSwim(Animal)) {}

const duck = new Duck("Donald");

duck.fly();
duck.swim();
```

This technique allows us to combine behaviors through class composition.

---

## 4. Mixin vs Inheritance vs Composition

| Technique | Main Idea |
|---|---|
| Inheritance | A class extends another class |
| Composition | An object contains or uses other components |
| Mixins | Reusable behaviors are added to classes or objects |

### Important Notes About Mixins

- JavaScript classes support single class inheritance.
- Mixins can provide multiple reusable behaviors.
- Mixins can cause naming conflicts if they define methods with the same name.
- Avoid adding too many unrelated behaviors to one class.
- Use mixins only when they make the design simpler.

---

## 5. Object.freeze()

`Object.freeze()` prevents adding, removing, or changing an object's own properties through ordinary operations.

```javascript
const user = {
    name: "Ahmed"
};

Object.freeze(user);

user.name = "Mohamed";
user.age = 20;

console.log(user);
```

The object remains unchanged.

Important:

`Object.freeze()` is shallow.

Nested objects can still be modified unless they are frozen separately.

```javascript
const user = {
    name: "Ahmed",
    address: {
        city: "Cairo"
    }
};

Object.freeze(user);

user.address.city = "Alexandria";

console.log(user.address.city); // Alexandria
```

---

## 6. Object.seal()

`Object.seal()` prevents adding or removing properties, but existing writable properties can still be changed.

```javascript
const user = {
    name: "Ahmed"
};

Object.seal(user);

user.name = "Mohamed"; // Allowed

user.age = 20; // Not allowed

delete user.name; // Not allowed
```

---

## 7. Object.preventExtensions()

Prevents adding new properties to an object.

Existing properties can still be modified or deleted if their descriptors allow it.

```javascript
const user = {
    name: "Ahmed"
};

Object.preventExtensions(user);

user.age = 20; // Not added

user.name = "Mohamed"; // Allowed
```

### Comparison

| Method | Add Properties | Delete Properties | Change Existing Writable Values |
|---|---|---|---|
| `Object.freeze()` | No | No | No |
| `Object.seal()` | No | No | Yes |
| `Object.preventExtensions()` | No | Yes | Yes |

These methods are shallow; they do not automatically protect nested objects.

---

## Simple English Notes

- Mixins provide reusable behavior without requiring a shared parent class.
- JavaScript does not have a built-in mixin keyword.
- `Object.assign()` can copy mixin methods onto an object or prototype.
- Class factories can combine multiple behaviors.
- Mixins can create naming conflicts.
- `Object.freeze()` prevents ordinary changes to an object's own properties.
- `Object.seal()` prevents adding or removing properties but allows changing existing writable values.
- `Object.preventExtensions()` only prevents adding new properties.
- These object-protection methods are shallow.

## Assignment 9: Game Character System

Create a game character system.

Requirements:

1. Create a base class called `Character`.
2. Add `name` and `health`.
3. Create a `canFly` mixin.
4. Create a `canSwim` mixin.
5. Create a `canAttack` mixin.
6. Create different character classes that combine different abilities.
7. Make sure each character only receives the abilities it needs.

Challenges:

- Create a character with both flying and swimming abilities.
- Create a character that can attack but cannot fly.
- Try adding the same method name through two mixins and observe the result.
- Explain how mixins differ from inheritance and composition.

---

# Final OOP Project: Banking Management System

After completing all nine parts, build a small banking system that combines the concepts you learned.

## Requirements

### 1. BankAccount Class

- Private field: `#balance`
- Instance properties: `owner`, `accountNumber`
- Static property: `totalAccounts`
- Static method: `getTotalAccounts()`
- Getter: `balance`
- Methods: `deposit()` and `withdraw()`

### 2. SavingsAccount Class

- Extends `BankAccount`.
- Uses `super()`.
- Adds an `interestRate`.
- Implements `calculateInterest()`.

### 3. CurrentAccount Class

- Extends `BankAccount`.
- Adds an `overdraftLimit`.
- Overrides `withdraw()` to support the overdraft limit.

### 4. Polymorphism

Create a function called `processInterest(account)`.

It should call:

```javascript
account.calculateInterest();
```

Different account types should implement their own calculation behavior.

### 5. Encapsulation

- Prevent direct access to the balance.
- Validate deposits and withdrawals.
- Do not expose sensitive internal information.

### 6. Static Members

- Count all created accounts.
- Provide a method to display the number of accounts.

### 7. Composition

Create a separate `TransactionLogger` component.

It should log deposits and withdrawals.

Inject it into the account classes instead of making every account inherit from a logger class.

### 8. Extra Challenges

- Add a transaction history.
- Add a transaction ID.
- Prevent invalid transactions.
- Use getters and setters where appropriate.
- Use `instanceof` to check account types where needed.
- Write test cases for normal and invalid operations.

---

# Recommended Learning Order

1. `this`, `call()`, `apply()`, `bind()`
2. Static properties and methods
3. Inheritance and `super()`
4. Polymorphism
5. Private fields and methods
6. Abstraction and composition
7. Prototype and object methods
8. Property descriptors
9. Mixins and object protection methods
10. Final Banking Management System

**Important:** Do not memorize every method. Focus on understanding why it exists, when to use it, and what problem it solves.