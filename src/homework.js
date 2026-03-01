// ./src/homework.js

import { printArray, reverseArray, search } from "./utils/array_funcs.js";

/**
 * Demonstrates array utilities:
 * - printing
 * - reversing
 * - linear search
 */
function main() {
	const primes = [2, 3, 5, 7, 11, 13, 17, 19];

	console.log("Original array:");
	printArray(primes);

	reverseArray(primes);

	console.log("Reversed array:");
	printArray(primes);

	const existingValue = 13;
	const missingValue = 10;

	const existingIndex = search(primes, existingValue);
	const missingIndex = search(primes, missingValue);

	console.log(`Index of ${existingValue}: ${existingIndex}`); // 2
	console.log(`Index of ${missingValue}: ${missingIndex}`); // -1
}

main();
