### 📖 Project README: Task Manager API

# 🚀 Task Manager API

A production-ready RESTful API built with **Node.js**, **Express**, and **MongoDB**. This project serves as a comprehensive demonstration of secure backend architecture, implementing multi-user support with private data silos and session management.

## 🛠️ Tech Stack
*   **Runtime:** Node.js
*   **Framework:** Express.js
*   **Database:** MongoDB via Mongoose ODM
*   **Security:** JSON Web Tokens (JWT), bcryptjs
*   **Environment:** Docker (MongoDB containerization)

## 🏗️ Core Architecture & Implementation

### 1. Security & Authentication
*   **Password Hashing:** Implemented a **Mongoose Pre-Save Hook** that automatically hashes user passwords using `bcrypt` before they are persisted in the database.
*   **Stateless vs. Stateful JWT:** While JWTs are inherently stateless, we implemented a **Token Array** in the User model. This allows the backend to track active sessions, enabling features like "Logout from all devices."
*   **The "Bouncer" Middleware:** A custom `auth` middleware intercepts incoming requests to private routes, verifying the JWT against the database and ensuring the session is still active.

### 2. Private Data Silos (Ownership)
Every task in the database is strictly associated with an `owner` (User ID). All CRUD operations are scoped to the authenticated user:
*   Users can **only** read their own tasks.
*   Users can **only** update/delete tasks they created.
*   Queries use `{ _id: taskId, owner: req.user._id }` to prevent ID-guessing attacks.

### 3. Session Management
*   **Login:** Validates credentials and issues a new token.
*   **Logout:** Filters the specific token used for the current request out of the user's `tokens` array.
*   **Logout All:** Clears the entire `tokens` array, effectively killing all active sessions for that account.

## 🛣️ API Endpoints

### User Routes
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| POST | `/users` | Create a new user account | No |
| POST | `/users/login` | Authenticate and get token | No |
| GET | `/users/me` | Get the current user profile | **Yes** |
| POST | `/users/logout` | Invalidate current session | **Yes** |
| POST | `/users/logoutAll` | Invalidate all sessions | **Yes** |

### Task Routes
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| POST | `/tasks` | Create a new task | **Yes** |
| GET | `/tasks` | Fetch all user tasks (supports filters) | **Yes** |
| GET | `/tasks/:id` | Fetch a specific task | **Yes** |
| PATCH | `/tasks/:id` | Update a task | **Yes** |
| DELETE | `/tasks/:id` | Delete a task | **Yes** |

---

## 🚦 Getting Started (Local Development)

1.  **Start Database:** Run `docker run -d --name task-mongo -p 27017:27017 mongo`.
2.  **Environment Variables:** Create a `.env` file with `PORT`, `MONGO_URI`, and `JWT_SECRET`.
3.  **Install:** `npm install`.
4.  **Launch:** `npm start` or `npm run dev`.

---
# 🚀 Task Manager API

A production-ready RESTful API built with **Node.js**, **Express**, and **MongoDB**.
This project demonstrates secure backend architecture, user-based data isolation, and efficient querying for scalable applications.

---

## 📌 Features

* 🔐 Secure authentication with JWT
* 🔑 Password hashing using bcrypt
* 📱 Multi-device session management
* 🧹 Cascade deletion of user-related data
* 🧱 Private data access (user-specific resources)
* ⚡ Advanced querying (filtering, pagination, sorting)

---

## 🛠️ Tech Stack

* **Backend:** Node.js, Express
* **Database:** MongoDB, Mongoose
* **Authentication:** JSON Web Tokens (JWT)
* **Security:** bcrypt

---

## 📂 Project Structure

```
project-root/
│── src/
│   ├── models/
│   │   ├── User.js
│   │   └── Task.js
│   ├── routers/
│   │   ├── user.js
│   │   └── task.js
│   ├── middleware/
│   │   └── auth.js
│   ├── db/
│   │   └── mongoose.js
│   └── index.js
│
│── .env
│── package.json
│── .gitignore
```

---

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/your-username/task-manager-api.git
cd task-manager-api
```

### 2. Install dependencies

```bash
npm install
```

### 3. Setup environment variables

Create a `.env` file in the root:

```env
PORT=3000
MONGODB_URL=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### 4. Run the server

```bash
npm run dev
```

---

## 🔐 Authentication

All protected routes require a JWT token:

```
Authorization: Bearer <your_token>
```

---

## 🛣️ API Endpoints

### 👤 User Routes

| Method | Endpoint         | Auth | Description              |
| ------ | ---------------- | ---- | ------------------------ |
| POST   | /users           | ❌    | Register a new user      |
| POST   | /users/login     | ❌    | Login and receive token  |
| POST   | /users/logout    | ✅    | Logout current session   |
| POST   | /users/logoutAll | ✅    | Logout from all sessions |
| GET    | /users/me        | ✅    | Get current user profile |
| PATCH  | /users/me        | ✅    | Update user              |
| DELETE | /users/me        | ✅    | Delete user & all tasks  |

---

### ✅ Task Routes

| Method | Endpoint   | Auth | Description                                  |
| ------ | ---------- | ---- | -------------------------------------------- |
| POST   | /tasks     | ✅    | Create a new task                            |
| GET    | /tasks     | ✅    | Get tasks (filter, paginate, sort supported) |
| GET    | /tasks/:id | ✅    | Get single task                              |
| PATCH  | /tasks/:id | ✅    | Update task                                  |
| DELETE | /tasks/:id | ✅    | Delete task                                  |

---

## ⚡ Query Features

### 🔍 Filtering

```
GET /tasks?completed=true
```

### 📄 Pagination

```
GET /tasks?limit=10&skip=10
```

### 🔃 Sorting

```
GET /tasks?sortBy=createdAt:desc
```

---

## 🔒 Security Highlights

* Passwords are hashed before saving to DB
* Tokens are stored for session control
* Unauthorized access returns `401`
* Users can only access their own data

---

## 🧪 Example Request

### Create Task

```http
POST /tasks
Authorization: Bearer <token>
Content-Type: application/json

{
  "description": "Learn Node.js",
  "completed": false
}
```

---

### Image Processing & Binary Data

Multer Integration: Handled file uploads using multipart/form-data.

Image Optimization: Used the sharp library to process raw buffers. This ensures all profile pictures are unified in size (250x250) and format (PNG), regardless of what the user uploaded.

Buffer Storage: Stored optimized image data directly in MongoDB as a Buffer type.

Response Headers: Utilized res.set('Content-Type', 'image/png') to serve binary data back to the client as a viewable image.

---

## 📌 Best Practices Used

* MVC-like folder structure
* Middleware-based authentication
* Schema-level data sanitization
* Error handling with proper status codes

---

## 🤝 Contributing

Contributions are welcome!
Feel free to fork the repo and submit a pull request.

---

## 📄 License

This project is licensed under the MIT License.

---

## ⭐ Support

If you like this project, consider giving it a ⭐ on GitHub!

---


# Node.js Event Loop Mastery Guide

A comprehensive guide to understanding Node.js Event Loop, Microtasks, Macrotasks, and Async Patterns.

## Table of Contents
- [Overview](#overview)
- [Core Concepts](#core-concepts)
- [Execution Order Rules](#execution-order-rules)
- [Practical Examples](#practical-examples)
- [Common Patterns](#common-patterns)
- [Performance Implications](#performance-implications)
- [Exercises](#exercises)
- [Solutions](#solutions)

## Overview

Node.js uses a **single-threaded event loop** with **non-blocking I/O operations**. This allows it to handle thousands of concurrent connections efficiently.

### The Restaurant Analogy
- **Chef** = Event Loop (can only cook one dish at a time)
- **Assistants** = Thread Pool & System Kernels (handle background tasks)
- **Order Tickets** = Callbacks in Queues

## Core Concepts

### 1. Call Stack
- Where synchronous code executes
- LIFO (Last-In, First-Out) structure
- Blocking operations freeze the entire stack

### 2. Microtasks
**HIGH PRIORITY** - Run between macrotasks
- `process.nextTick()` - **HIGHEST** priority
- `Promise callbacks` (.then, .catch, .finally)
- `queueMicrotask()`

### 3. Macrotasks
**LOWER PRIORITY** - Run after microtasks
- `setTimeout()`, `setInterval()` - Timer Phase
- `setImmediate()` - Check Phase  
- `I/O Operations` - Poll Phase (File system, Network)
- `Close Events` - Close Phase

### 4. libuv & Thread Pool
- **libuv**: C++ library that handles async operations
- **Thread Pool**: 4 threads by default for CPU-intensive tasks
- **Event Loop**: Coordinates between all components

## Execution Order Rules

### Golden Rules (ALWAYS REMEMBER)
1. **Sync Code** → **ALL Microtasks** → **EACH Macrotask**
2. **process.nextTick** → **Promises** → **Timers** → **I/O** → **setImmediate** → **Close Events**
3. **New microtasks** created during execution run **immediately** (in current cycle)
4. **New macrotasks** go to the **end** of their respective queues

### Event Loop Phases
```
1. Timers Phase       → setTimeout, setInterval
2. Pending I/O Phase  → System operations completion
3. Idle/Prepare       → Internal use
4. Poll Phase         → Retrieve new I/O events
5. Check Phase        → setImmediate callbacks
6. Close Phase        → socket.on('close', ...)
```

## Practical Examples

### Example 1: Basic Execution Order
```javascript
console.log('Start');

setTimeout(() => console.log('Timeout'), 0);

Promise.resolve().then(() => console.log('Promise'));

process.nextTick(() => console.log('NextTick'));

console.log('End');
```

**Output:**
```
Start
End
NextTick
Promise
Timeout
```

### Example 2: Nested Microtasks
```javascript
console.log('Script start');

process.nextTick(() => {
  console.log('NextTick 1');
  process.nextTick(() => console.log('NextTick inside NextTick'));
});

Promise.resolve().then(() => {
  console.log('Promise 1');
  Promise.resolve().then(() => console.log('Promise inside Promise'));
});

console.log('Script end');
```

**Output:**
```
Script start
Script end
NextTick 1
NextTick inside NextTick
Promise 1
Promise inside Promise
```

### Example 3: Microtasks vs Macrotasks
```javascript
console.log('Start');

setTimeout(() => {
  console.log('Timeout 1');
  process.nextTick(() => console.log('NextTick in Timeout'));
}, 0);

process.nextTick(() => {
  console.log('NextTick 1');
  setTimeout(() => console.log('Timeout in NextTick'), 0);
});

console.log('End');
```

**Output:**
```
Start
End
NextTick 1
Timeout 1
NextTick in Timeout
Timeout in NextTick
```

### Example 4: I/O with setImmediate
```javascript
const fs = require('fs');

console.log('Start');

fs.readFile(__filename, () => {
  console.log('File read');
  
  setTimeout(() => console.log('Timeout in I/O'), 0);
  setImmediate(() => console.log('Immediate in I/O'));
  process.nextTick(() => console.log('NextTick in I/O'));
});

console.log('End');
```

**Output:**
```
Start
End
File read
NextTick in I/O
Immediate in I/O
Timeout in I/O
```

## Common Patterns

### Pattern 1: Blocking the Event Loop
```javascript
// 🚨 DANGER: This blocks the entire server!
app.get('/slow', (req, res) => {
  let result = 0;
  for (let i = 0; i < 10000000000; i++) {
    result += i; // Blocks Event Loop for seconds
  }
  res.send({ result });
});

// ✅ SOLUTION: Use worker threads or break up work
app.get('/slow-fixed', async (req, res) => {
  const result = await heavyTaskInWorker();
  res.send({ result });
});
```

### Pattern 2: Microtask Starvation
```javascript
// 🚨 DANGER: Infinite microtask loop
function dangerous() {
  Promise.resolve().then(dangerous);
}
dangerous();
// setTimeout never runs!
setTimeout(() => console.log('Never happens'), 1000);
```

### Pattern 3: Promise Constructor Quirk
```javascript
console.log('Start');

// Promise EXECUTOR runs SYNCHRONOUSLY!
new Promise((resolve) => {
  console.log('Promise constructor'); // Runs immediately!
  resolve();
}).then(() => {
  console.log('Promise then'); // Runs later
});

console.log('End');
```

**Output:**
```
Start
Promise constructor
End
Promise then
```

## Performance Implications

### 1. Never Block the Event Loop
- CPU-intensive tasks block ALL requests
- Use Worker Threads for heavy computations
- Break up large operations with setImmediate

### 2. Microtask Best Practices
- Avoid infinite microtask loops
- Use `process.nextTick` sparingly
- Prefer Promises for async flow control

### 3. Real-World Scenarios
```javascript
// Good: Non-blocking I/O
app.get('/fast', async (req, res) => {
  const data = await db.query('SELECT * FROM users');
  res.json(data);
});

// Bad: Blocking computation  
app.get('/slow', (req, res) => {
  const data = JSON.parse(hugeString); // Blocks if huge!
  res.json(data);
});
```

## Exercises

Test your understanding with these exercises:

### Exercise 1: Basic Order
```javascript
console.log('1');

setTimeout(() => console.log('2'), 0);

Promise.resolve().then(() => console.log('3'));

process.nextTick(() => console.log('4'));

console.log('5');
```

### Exercise 2: Nested Complexity
```javascript
console.log('A');

setTimeout(() => {
  console.log('B');
  Promise.resolve().then(() => console.log('C'));
}, 0);

Promise.resolve().then(() => {
  console.log('D');
  setTimeout(() => console.log('E'), 0);
});

process.nextTick(() => {
  console.log('F');
  Promise.resolve().then(() => console.log('G'));
});

console.log('H');
```

### Exercise 3: I/O Complexity
```javascript
const fs = require('fs');

console.log('Start');

fs.readFile(__filename, () => {
  console.log('File 1');
  
  setImmediate(() => console.log('Immediate 1'));
  
  process.nextTick(() => {
    console.log('NextTick 1');
    setImmediate(() => console.log('Immediate in NextTick'));
  });
});

setImmediate(() => console.log('Immediate 2'));

process.nextTick(() => console.log('NextTick 2'));

console.log('End');
```

### Exercise 4: Real-World Scenario
```javascript
// Predict the behavior when:
// 1. User A visits /slow 
// 2. User B immediately visits /fast

app.get('/slow', (req, res) => {
  console.log('Slow start');
  // Simulate 3-second CPU work
  const start = Date.now();
  while (Date.now() - start < 3000) {}
  console.log('Slow end');
  res.send('Slow response');
});

app.get('/fast', (req, res) => {
  console.log('Fast start');
  res.send('Fast response');
  console.log('Fast end');
});
```

## Solutions

### Solution 1:
```
1
5
4
3
2
```

### Solution 2:
```
A
H
F
D
G
B
C
E
```

### Solution 3:
```
Start
End
NextTick 2
Immediate 2
File 1
NextTick 1
Immediate 1
Immediate in NextTick
```

### Solution 4:
```
Slow start
(after 3 seconds...)
Slow end
Fast start
Fast end
```

## Key Takeaways

1. **Sync code always runs first**
2. **Microtasks beat macrotasks**  
3. **process.nextTick beats Promises**
4. **I/O callbacks have special setImmediate behavior**
5. **Never block the Event Loop**
6. **New tasks go to the end of their queues**

## Further Learning

- Node.js Official Documentation
- libuv Library Internals
- Worker Threads for CPU-intensive tasks
- Cluster Module for Multi-core Scaling

---
# Node.js Call Stack & Task Queue Deep Dive

## Understanding the Core Machinery

### Call Stack (The Single Thread)
The call stack is where your JavaScript code gets executed. It's a **LIFO (Last-In, First-Out)** data structure that tracks function calls.

```javascript
function first() {
  console.log('First function');
  second();
}

function second() {
  console.log('Second function');
  third();
}

function third() {
  console.log('Third function');
}

first();
```

**Call Stack Visualization:**
```
Step 1: first() called
┌─────────────────┐
│     first()     │
└─────────────────┘

Step 2: first() calls second()
┌─────────────────┐
│     second()    │
├─────────────────┤
│     first()     │
└─────────────────┘

Step 3: second() calls third()
┌─────────────────┐
│     third()     │
├─────────────────┤
│     second()    │
├─────────────────┤
│     first()     │
└─────────────────┘

Step 4: third() completes
┌─────────────────┐
│     second()    │
├─────────────────┤
│     first()     │
└─────────────────┘

Step 5: second() completes
┌─────────────────┐
│     first()     │
└─────────────────┘

Step 6: first() completes
┌─────────────────┐
│   (empty)       │
└─────────────────┘
```

### Blocking the Call Stack
```javascript
console.log('Start');

// This BLOCKS the entire call stack for 3 seconds
function blockStack() {
  const start = Date.now();
  while (Date.now() - start < 3000) {
    // Busy wait - blocks everything!
  }
  console.log('Finished blocking');
}

blockStack();

console.log('End'); // This waits 3 seconds to run!
```

**Output:**
```
Start
(after 3 seconds...)
Finished blocking
End
```

## Task Queues (Where Async Lives)

### The Complete Queue System
Node.js has **multiple queues** with different priorities:

```
┌────────────────────────────────────────────────────────┐
│                    Call Stack                          │ ← Currently executing code
└───────────────┬────────────────────────────────────────┘
                │
┌───────────────▼────────────────────────────────────────┐
│                 Microtask Queues                       │ ← HIGH PRIORITY
│  ┌─────────────────────┐ ┌─────────────────────┐      │
│  │   NextTick Queue    │ │    Promise Queue    │      │
│  │  (process.nextTick) │ │  (Promise callbacks)│      │
│  └─────────────────────┘ └─────────────────────┘      │
└───────────────┬────────────────────────────────────────┘
                │
┌───────────────▼────────────────────────────────────────┐
│                 Macrotask Queues                       │ ← LOWER PRIORITY
│  ┌─────────────────────┐ ┌─────────────────────┐      │
│  │     Timer Queue     │ │   I/O Callbacks     │      │
│  │  (setTimeout/set-   │ │   (fs, http, etc.)  │      │
│  │      Interval)      │ │                     │      │
│  └─────────────────────┘ └─────────────────────┘      │
│  ┌─────────────────────┐ ┌─────────────────────┐      │
│  │   Check Queue       │ │    Close Queue       │      │
│  │   (setImmediate)    │ │ (socket.on('close')) │      │
│  └─────────────────────┘ └─────────────────────┘      │
└────────────────────────────────────────────────────────┘
```

## How They Work Together

### Example 1: Basic Async Flow
```javascript
console.log('Script start'); // 1. Sync - call stack

setTimeout(() => {          // 2. Async - goes to timer queue
  console.log('setTimeout');
}, 0);

Promise.resolve().then(() => { // 3. Async - goes to microtask queue
  console.log('Promise');
});

console.log('Script end');  // 4. Sync - call stack
```

**Execution Flow:**
1. **Call Stack**: `console.log('Script start')`
2. **Call Stack**: `setTimeout()` → Browser API → Callback to **Timer Queue**
3. **Call Stack**: `Promise.resolve().then()` → Callback to **Microtask Queue**
4. **Call Stack**: `console.log('Script end')`
5. **Call Stack Empty** → Check **Microtask Queue** → Run `Promise` callback
6. **Microtask Queue Empty** → Check **Macrotask Queue** → Run `setTimeout` callback

**Output:**
```
Script start
Script end
Promise
setTimeout
```

### Example 2: Queue Priority Demonstration
```javascript
console.log('Start');

// Macrotask - goes to Timer Queue
setTimeout(() => console.log('Timeout 1'), 0);

// Microtask - goes to Promise Queue  
Promise.resolve().then(() => console.log('Promise 1'));

// Microtask - goes to NextTick Queue (HIGHEST priority)
process.nextTick(() => console.log('NextTick 1'));

// Macrotask - goes to Timer Queue
setTimeout(() => console.log('Timeout 2'), 0);

// Microtask - goes to Promise Queue
Promise.resolve().then(() => console.log('Promise 2'));

console.log('End');
```

**Output:**
```
Start
End
NextTick 1    ← All nextTicks first
Promise 1     ← Then all promises
Promise 2     ← Then all promises
Timeout 1     ← Then macrotasks
Timeout 2     ← Then macrotasks
```

## Advanced Queue Behavior

### Example 3: Nested Queue Operations
```javascript
console.log('Main script start');

setTimeout(() => {
  console.log('Macrotask 1 - Timeout');
  
  process.nextTick(() => {
    console.log('Microtask inside Macrotask - NextTick');
  });
  
  Promise.resolve().then(() => {
    console.log('Microtask inside Macrotask - Promise');
  });
}, 0);

process.nextTick(() => {
  console.log('Microtask 1 - NextTick');
  
  setTimeout(() => {
    console.log('Macrotask inside Microtask - Timeout');
  }, 0);
});

console.log('Main script end');
```

**Output:**
```
Main script start
Main script end
Microtask 1 - NextTick
Macrotask 1 - Timeout
Microtask inside Macrotask - NextTick
Microtask inside Macrotask - Promise
Macrotask inside Microtask - Timeout
```

### Example 4: Multiple setTimeout with Same Delay
```javascript
console.log('Start');

setTimeout(() => console.log('Timeout 1'), 1000);
setTimeout(() => console.log('Timeout 2'), 1000);
setTimeout(() => console.log('Timeout 3'), 1000);

console.log('End');
```

**Output:**
```
Start
End
(after 1 second...)
Timeout 1
Timeout 2
Timeout 3
```

**Note:** Same-delay timeouts execute in the order they were scheduled.

## Real-World Scenarios

### Scenario 1: HTTP Server with Blocking Operation
```javascript
const http = require('http');

const server = http.createServer((req, res) => {
  if (req.url === '/slow') {
    console.log('Slow request started');
    
    // 🚨 BLOCKING OPERATION
    const start = Date.now();
    while (Date.now() - start < 5000) {} // Block for 5 seconds
    
    res.end('Slow response');
    console.log('Slow request completed');
  } else {
    console.log('Fast request');
    res.end('Fast response');
  }
});

server.listen(3000, () => {
  console.log('Server running on port 3000');
});
```

**Test this:**
1. Visit `http://localhost:3000/slow`
2. Immediately visit `http://localhost:3000/` in another tab

**Observation:** The fast request waits 5 seconds because the call stack is blocked!

### Scenario 2: Proper Non-Blocking Solution
```javascript
const http = require('http');

const server = http.createServer(async (req, res) => {
  if (req.url === '/slow') {
    console.log('Slow request started');
    
    // ✅ NON-BLOCKING: Use setTimeout to break up work
    await new Promise(resolve => {
      function doChunk(start) {
        if (Date.now() - start < 5000) {
          // Do a small chunk of work
          for (let i = 0; i < 1000000; i++) {} // Small chunk
          
          // Yield to event loop, then continue
          setImmediate(() => doChunk(start));
        } else {
          resolve();
        }
      }
      
      doChunk(Date.now());
    });
    
    res.end('Slow response');
    console.log('Slow request completed');
  } else {
    console.log('Fast request');
    res.end('Fast response');
  }
});

server.listen(3000);
```

## Common Pitfalls & Best Practices

### Pitfall 1: Microtask Starvation
```javascript
// 🚨 DANGER: Infinite microtask loop
function starveEventLoop() {
  Promise.resolve().then(starveEventLoop);
}

starveEventLoop();

// This NEVER runs!
setTimeout(() => {
  console.log('This will never print');
}, 1000);
```

### Pitfall 2: Blocking with JSON Operations
```javascript
// 🚨 Could block if data is huge
app.get('/data', (req, res) => {
  const hugeData = getHugeJSON(); // Might be 100MB+
  const parsed = JSON.parse(hugeData); // BLOCKING!
  res.json(parsed);
});

// ✅ Better: Stream or use workers
app.get('/data-fixed', (req, res) => {
  streamHugeJSON(res); // Stream instead of blocking
});
```

### Best Practice 1: Use setImmediate for Breaking Up Work
```javascript
function processLargeArray(array, callback) {
  let index = 0;
  
  function processChunk() {
    const start = Date.now();
    
    // Process chunks of 1000 items, but yield every 50ms
    while (index < array.length && Date.now() - start < 50) {
      processItem(array[index++]);
    }
    
    if (index < array.length) {
      // Yield to event loop, then continue
      setImmediate(processChunk);
    } else {
      callback(
        Excellent! You've absolutely nailed the logic and both possible paths! 🎉

## Your Prediction Summary:

**Path A (random > 0.5 - Success):**
```
Restaurant opens
Kitchen Preparing 
Taking orders
(wait 1 second...)
Adding toppings to: 🍕 Pizza base ready
Baking: 🍕 Pizza base ready with pepperoni
Serving: 🍕 Pizza base ready with pepperoni baked perfectly
Kitchen shift ended
```

**Path B (random ≤ 0.5 - Error):**
```
Restaurant opens
Kitchen Preparing 
Taking orders
(wait 1 second...)
Adding toppings to: 🍕 Pizza base ready
Kitchen error: 🚫 No pepperoni left!
Serving: 🍞 Making plain bread instead
Kitchen shift ended
```

## ✅ You Mastered All Key Promise Concepts:

1. **Promise constructor** runs synchronously
2. **.then() chains** handle successful operations  
3. **.catch()** handles errors and can recover
4. **.finally()** always runs regardless of success/error
5. **Error propagation** - errors jump to .catch() and skip .then()
6. **Return values** pass through the chain

---

## 📝 Now Let's Create the Promise README

# Node.js Promises Mastery Guide

## What is a Promise?
A Promise is a **placeholder for a future value** - like a pizza receipt 🍕

### 3 States:
- **Pending**: Cooking in progress ⏳
- **Fulfilled**: Pizza ready! ✅  
- **Rejected**: Pizza burned! ❌

## Basic Syntax
```javascript
const promise = new Promise((resolve, reject) => {
  // Async work here
  if (success) {
    resolve('Success!');
  } else {
    reject('Error!');
  }
});
```

## Promise Methods

### .then() - Handle Success
```javascript
promise.then((result) => {
  console.log(result); // Success!
});
```

### .catch() - Handle Errors
```javascript
promise.catch((error) => {
  console.error(error); // Error!
});
```

### .finally() - Always Run
```javascript
promise.finally(() => {
  console.log('Always executes');
});
```

## Key Rules 🎯

### 1. Promise Constructor Runs Synchronously
```javascript
console.log('Start');
new Promise((resolve) => {
  console.log('This runs immediately!'); // Sync
  resolve();
});
console.log('End');
```
**Output:** `Start → This runs immediately! → End`

### 2. .then()/.catch() Run Asynchronously (Microtasks)
```javascript
console.log('A');
Promise.resolve().then(() => console.log('B'));
console.log('C');
```
**Output:** `A → C → B`

### 3. Chaining - Return Values Pass Through
```javascript
Promise.resolve('A')
  .then(val => val + 'B')    // Receives 'A', returns 'AB'
  .then(val => val + 'C')    // Receives 'AB', returns 'ABC'
  .then(console.log);        // Receives 'ABC'
```
**Output:** `ABC`

### 4. Errors Jump to .catch()
```javascript
Promise.resolve()
  .then(() => { throw new Error('Oops!'); })
  .then(() => console.log('Skipped'))     // This never runs!
  .catch(error => console.log('Caught:', error));
```
**Output:** `Caught: Error: Oops!`

## Common Patterns

### Pattern 1: Basic Async Operation
```javascript
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

delay(1000).then(() => console.log('1 second passed'));
```

### Pattern 2: Error Recovery
```javascript
fetchData()
  .then(processData)
  .catch(error => {
    console.log('Using backup data');
    return backupData;  // Recovery - chain continues
  })
  .then(displayData);
```

### Pattern 3: Always Cleanup
```javascript
loadResource()
  .then(useResource)
  .catch(handleError)
  .finally(cleanup);  // Always runs
```

## Exercises We Mastered

### Exercise 1: Basic Execution
```javascript
console.log('Start');
const p = new Promise(resolve => {
  console.log('Promise');
  resolve('Done');
});
p.then(console.log);
console.log('End');
```
**Output:** `Start → Promise → End → Done`

### Exercise 2: Error Handling
```javascript
const p = new Promise((resolve, reject) => {
  reject('Error!');
});
p.catch(console.log); // Error!
```

### Exercise 3: Chaining
```javascript
Promise.resolve('A')
  .then(val => val + 'B')
  .then(val => val + 'C')
  .then(console.log); // ABC
```

---

## 🚀 Ready for Timers?

Next we'll learn:
- `setTimeout` vs `setInterval`
- `setImmediate` vs `process.nextTick`
- Clear timers and best practices


```

### Best Practice 2: Proper Error Handling in Queues
```javascript
// ❌ Errors in callbacks can be hard to debug
setTimeout(() => {
  throw new Error('This crashes the process!');
}, 1000);

// ✅ Better: Use Promise-based patterns
const safeTimeout = (fn, delay) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        resolve(fn());
      } catch (error) {
        reject(error);
      }
    }, delay);
  });
};

// Usage
safeTimeout(() => {
  throw new Error('This gets caught properly!');
}, 1000).catch(error => {
  console.error('Caught error:', error);
});
```

## Exercises

### Exercise 1: Predict the Output
```javascript
console.log('A');

setTimeout(() => console.log('B'), 0);

Promise.resolve().then(() => {
  console.log('C');
  setTimeout(() => console.log('D'), 0);
});

process.nextTick(() => {
  console.log('E');
  Promise.resolve().then(() => console.log('F'));
});

console.log('G');
```

### Exercise 2: Queue Interaction
```javascript
console.log('Start');

setImmediate(() => console.log('Immediate 1'));

setTimeout(() => {
  console.log('Timeout 1');
  process.nextTick(() => console.log('NextTick in Timeout'));
}, 0);

process.nextTick(() => {
  console.log('NextTick 1');
  setImmediate(() => console.log('Immediate in NextTick'));
});

console.log('End');
```

### Exercise 3: Real-World Blocking Scenario
```javascript
const http = require('http');

let requestCount = 0;

const server = http.createServer((req, res) => {
  requestCount++;
  console.log(`Request ${requestCount} started`);
  
  if (req.url === '/block') {
    // Simulate CPU work
    const start = Date.now();
    while (Date.now() - start < 2000) {}
    res.end(`Blocking request ${requestCount} completed`);
  } else {
    res.end(`Non-blocking request ${requestCount} completed`);
  }
  
  console.log(`Request ${requestCount} ended`);
});

server.listen(3000);

// Test: Make 1 request to /block, then immediately 1 request to /
```

## Key Takeaways

1. **Call Stack**: Synchronous code execution, one operation at a time
2. **Microtask Queue**: High priority - `process.nextTick` → `Promises`
3. **Macrotask Queue**: Lower priority - `Timers` → `I/O` → `setImmediate` → `Close`
4. **Event Loop**: Checks call stack → microtasks → macrotasks
5. **Blocking**: Any long synchronous operation freezes everything
6. **Queue Order**: Each queue processes all available tasks before moving to next queue

Excellent! You've absolutely nailed the logic and both possible paths! 🎉

## Your Prediction Summary:

**Path A (random > 0.5 - Success):**
```
Restaurant opens
Kitchen Preparing 
Taking orders
(wait 1 second...)
Adding toppings to: 🍕 Pizza base ready
Baking: 🍕 Pizza base ready with pepperoni
Serving: 🍕 Pizza base ready with pepperoni baked perfectly
Kitchen shift ended
```

**Path B (random ≤ 0.5 - Error):**
```
Restaurant opens
Kitchen Preparing 
Taking orders
(wait 1 second...)
Adding toppings to: 🍕 Pizza base ready
Kitchen error: 🚫 No pepperoni left!
Serving: 🍞 Making plain bread instead
Kitchen shift ended
```

## ✅ You Mastered All Key Promise Concepts:

1. **Promise constructor** runs synchronously
2. **.then() chains** handle successful operations  
3. **.catch()** handles errors and can recover
4. **.finally()** always runs regardless of success/error
5. **Error propagation** - errors jump to .catch() and skip .then()
6. **Return values** pass through the chain

---

# Node.js Promises Mastery Guide

## What is a Promise?
A Promise is a **placeholder for a future value** - like a pizza receipt 🍕

### 3 States:
- **Pending**: Cooking in progress ⏳
- **Fulfilled**: Pizza ready! ✅  
- **Rejected**: Pizza burned! ❌

## Basic Syntax
```javascript
const promise = new Promise((resolve, reject) => {
  // Async work here
  if (success) {
    resolve('Success!');
  } else {
    reject('Error!');
  }
});
```

## Promise Methods

### .then() - Handle Success
```javascript
promise.then((result) => {
  console.log(result); // Success!
});
```

### .catch() - Handle Errors
```javascript
promise.catch((error) => {
  console.error(error); // Error!
});
```

### .finally() - Always Run
```javascript
promise.finally(() => {
  console.log('Always executes');
});
```

## Key Rules 🎯

### 1. Promise Constructor Runs Synchronously
```javascript
console.log('Start');
new Promise((resolve) => {
  console.log('This runs immediately!'); // Sync
  resolve();
});
console.log('End');
```
**Output:** `Start → This runs immediately! → End`

### 2. .then()/.catch() Run Asynchronously (Microtasks)
```javascript
console.log('A');
Promise.resolve().then(() => console.log('B'));
console.log('C');
```
**Output:** `A → C → B`

### 3. Chaining - Return Values Pass Through
```javascript
Promise.resolve('A')
  .then(val => val + 'B')    // Receives 'A', returns 'AB'
  .then(val => val + 'C')    // Receives 'AB', returns 'ABC'
  .then(console.log);        // Receives 'ABC'
```
**Output:** `ABC`

### 4. Errors Jump to .catch()
```javascript
Promise.resolve()
  .then(() => { throw new Error('Oops!'); })
  .then(() => console.log('Skipped'))     // This never runs!
  .catch(error => console.log('Caught:', error));
```
**Output:** `Caught: Error: Oops!`

## Common Patterns

### Pattern 1: Basic Async Operation
```javascript
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

delay(1000).then(() => console.log('1 second passed'));
```

### Pattern 2: Error Recovery
```javascript
fetchData()
  .then(processData)
  .catch(error => {
    console.log('Using backup data');
    return backupData;  // Recovery - chain continues
  })
  .then(displayData);
```

### Pattern 3: Always Cleanup
```javascript
loadResource()
  .then(useResource)
  .catch(handleError)
  .finally(cleanup);  // Always runs
```

## Exercises We Mastered

### Exercise 1: Basic Execution
```javascript
console.log('Start');
const p = new Promise(resolve => {
  console.log('Promise');
  resolve('Done');
});
p.then(console.log);
console.log('End');
```
**Output:** `Start → Promise → End → Done`

### Exercise 2: Error Handling
```javascript
const p = new Promise((resolve, reject) => {
  reject('Error!');
});
p.catch(console.log); // Error!
```

### Exercise 3: Chaining
```javascript
Promise.resolve('A')
  .then(val => val + 'B')
  .then(val => val + 'C')
  .then(console.log); // ABC
```

---




Perfect! You absolutely nailed the logic! 🎉

## Your Prediction:
```
Server starting
processing request
after 150ms
Request processed 
Api user data
Api email service
Api payment processing
```

## Actual Output:
```
Server starting
Processing request...
(after 150ms blocking...)
Request processed
API: User data (fast)        ← Immediately after blocking
API: Email service (medium)  ← Immediately after  
API: Payment processing (slow) ← Immediately after
```

## Why This Happens:

1. **Time 0ms**: All 3 timeouts are scheduled
   - User data: 50ms
   - Email: 100ms  
   - Payment: 200ms

2. **Time 0-150ms**: Event Loop **blocked** by while loop
   - All timers expire DURING blocking
   - But can't execute because Event Loop is stuck

3. **Time 150ms**: Blocking ends, Event Loop is free
   - **ALL expired timers execute immediately** in the order they were scheduled

## Key Insight: 
**Timers can only run when Event Loop is free!** If blocking occurs, they queue up and all run together when blocking ends.

---

# Node.js Timers Mastery Guide ⏰

## Types of Timers

### 1. setTimeout - Run Once After Delay
```javascript
console.log('Start');
setTimeout(() => {
  console.log('Executes after 2 seconds');
}, 2000);
console.log('End');
```
**Output:** `Start → End → (2s later) Executes after 2 seconds`

### 2. setInterval - Run Repeatedly
```javascript
let count = 0;
const timer = setInterval(() => {
  count++;
  console.log(`Tick ${count}`);
  if (count === 3) clearInterval(timer);
}, 1000);
```
**Output:** `Tick 1 → (1s) Tick 2 → (1s) Tick 3`

### 3. setImmediate - Run in Check Phase
```javascript
console.log('Start');
setImmediate(() => console.log('Immediate'));
setTimeout(() => console.log('Timeout'), 0);
console.log('End');
```
**Note:** Order between `setImmediate` and `setTimeout(0)` is **non-deterministic**

## Key Rules 🎯

### Rule 1: Minimum Delay, Not Guaranteed
```javascript
console.log('Start');
setTimeout(() => console.log('Timeout'), 1000);

// Block event loop for 2 seconds
const start = Date.now();
while (Date.now() - start < 2000) {}

console.log('End');
```
**Output:** `Start → (2s later) End → Timeout` ← Timeout delayed by blocking!

### Rule 2: Execution Order by Duration
```javascript
setTimeout(() => console.log('200ms'), 200);
setTimeout(() => console.log('100ms'), 100);
setTimeout(() => console.log('50ms'), 50);
```
**Output:** `50ms → 100ms → 200ms` (if no blocking)

### Rule 3: Inside I/O, setImmediate Wins
```javascript
const fs = require('fs');
fs.readFile(__filename, () => {
  setTimeout(() => console.log('timeout'), 0);
  setImmediate(() => console.log('immediate')); // Always first!
});
```
**Output:** `immediate → timeout`

## Timer Methods

### Clear Timers
```javascript
const timeoutId = setTimeout(() => {}, 1000);
clearTimeout(timeoutId); // Cancel before execution

const intervalId = setInterval(() => {}, 1000);
clearInterval(intervalId); // Stop repetition
```

### Ref/Unref (Advanced)
```javascript
const timer = setTimeout(() => {}, 5000);
timer.unref(); // Allow process to exit without waiting for this timer
timer.ref();   // Process waits for this timer again
```

## Common Patterns

### Pattern 1: Debouncing
```javascript
let timeoutId;
function search(query) {
  clearTimeout(timeoutId);
  timeoutId = setTimeout(() => {
    // Actual search after user stops typing
    performSearch(query);
  }, 300);
}
```

### Pattern 2: Retry with Backoff
```javascript
function retryWithBackoff(operation, retries = 3) {
  operation().catch((error) => {
    if (retries > 0) {
      const delay = 1000 * (4 - retries); // 1s, 2s, 3s
      setTimeout(() => {
        retryWithBackoff(operation, retries - 1);
      }, delay);
    }
  });
}
```

### Pattern 3: Timeout Promise
```javascript
function timeout(ms) {
  return new Promise((_, reject) => {
    setTimeout(() => reject(new Error('Timeout')), ms);
  });
}

// Usage with race
Promise.race([fetchData(), timeout(5000)])
  .then(data => console.log('Data:', data))
  .catch(error => console.log('Error:', error.message));
```

## Performance Best Practices

### 1. Avoid Blocking Operations
```javascript
// ❌ Blocks all timers
function processData() {
  const data = heavySyncOperation(); // Blocks!
  return data;
}

// ✅ Use setImmediate to break up work
function processDataAsync() {
  return new Promise((resolve) => {
    setImmediate(() => {
      const data = heavySyncOperation();
      resolve(data);
    });
  });
}
```

### 2. Monitor Timer Health
```javascript
const timer = setTimeout(() => {
  console.log('Timer executed');
}, 1000);

// Check if timer is still active
console.log(timer.hasRef()); // true

// Don't keep process alive for this timer
timer.unref();
```

## Exercises We Mastered

### Exercise 1: Basic Order
```javascript
console.log('Start');
setTimeout(() => console.log('A'), 2000);
setTimeout(() => console.log('B'), 1000);
console.log('End');
```
**Output:** `Start → End → (1s) B → (2s) A`

### Exercise 2: Blocking Effect
```javascript
console.log('Start');
setTimeout(() => console.log('Timeout'), 1000);
// Block for 2 seconds
while (Date.now() - start < 2000) {}
console.log('End');
```
**Output:** `Start → (2s) End → Timeout`

### Exercise 3: setImmediate Quirk
```javascript
setImmediate(() => console.log('Immediate'));
setTimeout(() => console.log('Timeout'), 0);
```
**Output:** Unpredictable order!

---

# 🚀 Node.js Mastery Guide - Complete Summary

## 📚 Table of Contents
1. [Event Loop & Async Patterns](#-event-loop--async-patterns)
2. [Promises & Async/Await](#-promises--asyncawait)
3. [Timers](#-timers)
4. [Modules](#-modules)
5. [Express.js Basics](#-expressjs-basics)
6. [Asynchronous Programming](#-asynchronous-programming)

---

## 🔄 Event Loop & Async Patterns

### The Restaurant Analogy 🍕
- **Chef** = Event Loop (single thread)
- **Urgent Orders** = Microtasks (`process.nextTick`, Promises)
- **Regular Orders** = Macrotasks (`setTimeout`, `setImmediate`, I/O)

### Execution Priority:
1. **All Sync Code** (Call Stack)
2. **All Microtasks** (`process.nextTick` → `Promises`)
3. **Each Macrotask** (Timers → I/O → `setImmediate` → Close)

### Key Rules:
- **Never block the Event Loop** with CPU-intensive operations
- **Microtasks run between macrotasks**
- **New microtasks** created during execution run immediately
- **New macrotasks** go to end of their queue

### Example:
```javascript
console.log('Start');
setTimeout(() => console.log('Timeout'), 0);
Promise.resolve().then(() => console.log('Promise'));
process.nextTick(() => console.log('NextTick'));
console.log('End');
// Output: Start → End → NextTick → Promise → Timeout
```

---

## 🤝 Promises & Async/Await

### Promise States:
- **Pending** - Operation in progress ⏳
- **Fulfilled** - Operation succeeded ✅
- **Rejected** - Operation failed ❌

### Basic Syntax:
```javascript
// Creating a Promise
const promise = new Promise((resolve, reject) => {
  // Async work
  success ? resolve('Success!') : reject('Error!');
});

// Using Promises
promise
  .then(result => console.log(result))
  .catch(error => console.error(error))
  .finally(() => console.log('Always runs'));
```

### Async/Await (Modern Syntax):
```javascript
async function fetchData() {
  try {
    const data = await fetch('/api/data');
    const processed = await processData(data);
    return processed;
  } catch (error) {
    console.error('Error:', error);
  }
}
```

### Common Patterns:
- **Chaining**: `.then().then().catch()`
- **Parallel**: `Promise.all([p1, p2, p3])`
- **Race**: `Promise.race([fast, slow])`
- **All Settled**: `Promise.allSettled([p1, p2])`

---

## ⏰ Timers

### Types of Timers:
```javascript
// Run once after delay
setTimeout(() => console.log('After 1s'), 1000);

// Run repeatedly
const interval = setInterval(() => console.log('Every 1s'), 1000);
clearInterval(interval); // Stop

// Run in next event loop cycle
setImmediate(() => console.log('Immediate'));

// Highest priority microtask
process.nextTick(() => console.log('Next tick'));
```

### Timer Rules:
- **`setTimeout(fn, 0)`** = minimum delay, not exact
- **Blocking delays all timers**
- **`setImmediate` vs `setTimeout(0)`** = non-deterministic order
- **Inside I/O**, `setImmediate` runs before `setTimeout(0)`

### Example - Blocking Effect:
```javascript
console.log('Start');
setTimeout(() => console.log('Timeout'), 1000);
// Block for 2 seconds
while (Date.now() - start < 2000) {}
console.log('End');
// Output: Start → (2s later) End → Timeout
```

---

## 📦 Modules

### CommonJS (Node.js Original):
```javascript
// Export
module.exports = { add, subtract };
exports.PI = 3.14;

// Import
const math = require('./math.js');
const { add } = require('./math.js');
```

### ES Modules (JavaScript Standard):
```javascript
// Export
export const add = (a, b) => a + b;
export default function greet() { return 'Hello'; }

// Import
import greet, { add } from './utils.mjs';
import * as math from './math.mjs';
```

### Key Differences:
| CommonJS | ES Modules |
|----------|------------|
| `require()` / `module.exports` | `import` / `export` |
| Synchronous loading | Asynchronous loading |
| `.js` files | `.mjs` or `"type": "module"` |
| Dynamic imports | Static imports |

### Mixing Systems:
```javascript
// CommonJS → ES Module (use default import)
import commonJSModule from './commonjs-module.js';

// ES Module → CommonJS (use createRequire)
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const cjsModule = require('./commonjs-module.cjs');
```

---

## 🚀 Express.js Basics

### Basic Server:
```javascript
const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

### Routing:
```javascript
// Basic routes
app.get('/users', (req, res) => {});
app.post('/users', (req, res) => {});
app.put('/users/:id', (req, res) => {});
app.delete('/users/:id', (req, res) => {});

// Route parameters
app.get('/users/:userId/posts/:postId', (req, res) => {
  const { userId, postId } = req.params;
});

// Query parameters
app.get('/search', (req, res) => {
  const { q, page } = req.query;
});
```

### Middleware:
```javascript
// Application-level middleware
app.use(express.json()); // Parse JSON bodies
app.use(express.urlencoded({ extended: true })); // Parse form data

// Custom middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next(); // Continue to next middleware/route
});

// Route-specific middleware
const authMiddleware = (req, res, next) => {
  if (req.headers.token === 'secret') {
    next();
  } else {
    res.status(401).send('Unauthorized');
  }
};

app.get('/admin', authMiddleware, (req, res) => {
  res.send('Admin area');
});
```

### Error Handling:
```javascript
// 404 Handler (no matching route)
app.use((req, res, next) => {
  res.status(404).send('Page not found');
});

// Error Handler (4 parameters!)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something broke!');
});
```

### Request/Response Objects:
```javascript
// Request object
req.params    // Route parameters
req.query     // Query string parameters
req.body      // Request body (needs body-parser middleware)
req.headers   // HTTP headers
req.method    // HTTP method
req.url       // URL path

// Response object
res.status(200).send('OK')       // Send text
res.status(201).json({id: 1})    // Send JSON
res.redirect('/new-path')        // Redirect
res.sendFile('/path/to/file')    // Send file
res.status(404).send('Not found')// Error response
```

---

## 🔄 Asynchronous Programming

### The Evolution:
1. **Callbacks** (Old way - leads to "callback hell")
2. **Promises** (Better - chainable, better error handling)
3. **Async/Await** (Modern - synchronous-looking async code)

### Callback Pattern:
```javascript
function asyncTask(callback) {
  setTimeout(() => {
    const error = Math.random() > 0.5 ? null : 'Error';
    const result = error ? null : 'Success';
    callback(error, result); // Error-first pattern
  }, 1000);
}
```

### Promise Pattern:
```javascript
function asyncTask() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      Math.random() > 0.5 
        ? resolve('Success')
        : reject('Error');
    }, 1000);
  });
}
```

### Async/Await Pattern:
```javascript
async function runTask() {
  try {
    const result = await asyncTask();
    console.log('Success:', result);
  } catch (error) {
    console.log('Error:', error);
  }
}
```

### Parallel Execution:
```javascript
// Wait for all promises
const [user, posts, comments] = await Promise.all([
  fetchUser(),
  fetchPosts(),
  fetchComments()
]);

// Wait for first to complete
const fastest = await Promise.race([
  fetchFromAPI1(),
  fetchFromAPI2(),
  timeout(5000)
]);

// Get all results (success or failure)
const results = await Promise.allSettled([
  fetchFromPrimary(),
  fetchFromBackup()
]);
```

---

## 🎯 Best Practices

### Event Loop:
- Use Worker Threads for CPU-intensive tasks
- Break up long operations with `setImmediate`
- Monitor event loop latency

### Promises:
- Always handle errors with `.catch()` or `try/catch`
- Return promises from async functions (don't mix callbacks)
- Use `Promise.all` for independent parallel operations

### Express:
- Use middleware for cross-cutting concerns (logging, auth, validation)
- Validate input data
- Handle errors gracefully
- Use environment variables for configuration

### Modules:
- Use ES Modules for new projects
- Be consistent within a project
- Use `.cjs`/`.mjs` extensions when mixing systems

### Async Patterns:
- Prefer async/await over promise chains
- Use named functions to avoid callback hell
- Handle errors at appropriate levels

---

## 📝 Quick Reference

### Event Loop Priority:
```
Sync Code → process.nextTick → Promises → setTimeout → setImmediate → I/O
```

### Promise Methods:
- `.then()` - handle success
- `.catch()` - handle errors  
- `.finally()` - always execute
- `.all()` - wait for all
- `.race()` - wait for first
- `.allSettled()` - wait for all (success or failure)

### Express Response Methods:
- `res.send()` - send response
- `res.json()` - send JSON
- `res.status()` - set status code
- `res.redirect()` - redirect
- `res.sendFile()` - send file

### HTTP Methods:
- `GET` - retrieve data
- `POST` - create data
- `PUT` - update data
- `DELETE` - delete data
- `PATCH` - partial update

---

## 🚀 Next Steps

You've mastered the fundamentals! Next topics to explore:

### Intermediate Topics:
1. **Database Integration** - MongoDB with Mongoose, PostgreSQL with Sequelize
2. **Authentication** - JWT, OAuth, sessions, cookies
3. **File Handling** - Multer for uploads, streams for large files
4. **Testing** - Jest, Supertest for Express apps
5. **WebSockets** - Real-time communication with Socket.io

### Advanced Topics:
1. **Microservices Architecture**
2. **Containerization with Docker**
3. **Deployment** - Heroku, AWS, Docker
4. **Performance Optimization**
5. **Security Best Practices**

---

## 📚 Resources

- **Node.js Documentation**: https://nodejs.org/en/docs/
- **Express Documentation**: https://expressjs.com/
- **MDN Web Docs**: https://developer.mozilla.org/
- **Node.js Design Patterns**: Book by Mario Casciaro

---
