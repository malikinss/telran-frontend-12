# Homework 12 – Array Utilities

## Task Definition

The goal is to implement **three basic array utility functions** in JavaScript without using built-in methods like `.reverse()` or `.indexOf()`.

Specifically, the task requires:

1. Implementing `printArray(arr)`
2. Implementing `reverseArray(arr)` (in place)
3. Implementing `search(arr, value)` using linear search

All functions must be written in **ESM format** and properly validated.

---

## 📝 Description

This project implements a small **array utilities module** with:

- **`printArray`** – prints array elements with formatting.
- **`reverseArray`** – reverses an array in place without `.reverse()`.
- **`search`** – performs manual linear search without `.indexOf()`.

Helper functions ensure:

- Array validation
- Index validation
- Safe element swapping
- Flexible printing (inline or line-by-line)

Project structure:

```

./src/
├─ homework.js               # Demonstration / main entry
├─ utils/
│   ├─ array_funcs.js        # Core array utilities
│   └─ helpers.js            # Validation and helper functions
└─ index.html                 # HTML entry point for browser demo

```

---

## 🎯 Purpose

The homework focuses on:

1. **Manual algorithm implementation** – writing core logic without relying on built-in shortcuts.
2. **In-place modification** – understanding memory-efficient operations.
3. **Input validation** – ensuring robust and predictable behavior.
4. **Clean modular structure** – separating helpers from core logic using ESM.

---

## 🔍 How It Works

### 1️⃣ `printArray(arr)`

- Validates that input is an array.
- Prints elements with a decorative frame.
- Supports:
    - Inline printing (single line)
    - Line-by-line printing

Example:

```js
printArray([2, 3, 5]);
// ====================
// 2
// 3
// 5
// ====================
```

---

### 2️⃣ `reverseArray(arr)`

- Validates input.
- Uses index swapping from both ends toward the center.
- Does not create a new array.
- Does not use `.reverse()`.

Algorithm:

- Iterate from index `0` to `Math.floor(length / 2)`
- Swap symmetric elements

Example:

```js
const arr = [1, 2, 3];
reverseArray(arr);
console.log(arr);
// [3, 2, 1]
```

---

### 3️⃣ `search(arr, value)`

- Validates input.
- Iterates through array manually.
- Returns the index of the first match.
- Returns `-1` if not found.
- Does not use `.indexOf()`.

Example:

```js
search([10, 20, 30], 20); // 1
search([10, 20, 30], 5); // -1
```

---

## 📜 Output Example

```js
const primes = [2, 3, 5, 7, 11, 13, 17, 19];

printArray(primes);
// Original array printed

reverseArray(primes);

printArray(primes);
// Reversed array printed

console.log(search(primes, 13)); // 2
console.log(search(primes, 10)); // -1
```

---

## 📦 Usage

1️⃣ Include module in HTML:

```html
<script
	type="module"
	src="./homework.js"
></script>
```

2️⃣ Import utilities in another module:

```js
import { printArray, reverseArray, search } from "./utils/array_funcs.js";

const arr = [5, 1, 9];

printArray(arr);
reverseArray(arr);
console.log(search(arr, 1));
```

---

## ✅ Dependencies

- Modern browser or Node.js with **ESM support**.
- No external libraries required.

---

## 📊 Project Status

**Status:** ✅ Completed

- All three functions implemented without restricted built-ins.
- In-place reversal implemented correctly.
- Linear search implemented manually.
- Input and index validation included.
- Modular and reusable structure.

---

## 📄 License

MIT License

---

## 🧮 Conclusion

This project demonstrates **core array manipulation in JavaScript**:

- Manual algorithm implementation.
- Proper validation and error handling.
- Clean separation of logic and helpers.
- Reusable modular architecture.

---

Made with ❤️ and `JavaScript` by **Sam-Shepsl Malikin** 🎓
