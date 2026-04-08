/**
 * ALGORITMA 3: Count Word Occurrences
 * Given INPUT and QUERY arrays, count how many times each query word appears in INPUT
 * Example:
 * INPUT = ['xc', 'dz', 'bbb', 'dz']
 * QUERY = ['bbb', 'ac', 'dz']
 * OUTPUT = [1, 0, 2]
 */

function countOccurrences(input: string[], query: string[]): number[] {
  const result: number[] = [];

  // For each query word, count occurrences in input
  for (const queryWord of query) {
    let count = 0;
    for (const inputWord of input) {
      if (inputWord === queryWord) {
        count++;
      }
    }
    result.push(count);
  }

  return result;
}

// Alternative implementation using reduce (more functional)
function countOccurrencesAlternative(input: string[], query: string[]): number[] {
  return query.map((queryWord) => input.filter((inputWord) => inputWord === queryWord).length);
}

// Test cases
console.log('=== ALGORITMA 3: Count Word Occurrences ===');

const input = ['xc', 'dz', 'bbb', 'dz'];
const query = ['bbb', 'ac', 'dz'];

console.log(`INPUT = [${input.map((w) => `'${w}'`).join(', ')}]`);
console.log(`QUERY = [${query.map((w) => `'${w}'`).join(', ')}]`);

const output = countOccurrences(input, query);
console.log(`OUTPUT = [${output.join(', ')}]`);
console.log(`Expected: [1, 0, 2]\n`);

// Verify with alternative implementation
const outputAlternative = countOccurrencesAlternative(input, query);
console.log(`Alternative implementation OUTPUT = [${outputAlternative.join(', ')}]`);
console.log(`Both implementations match: ${JSON.stringify(output) === JSON.stringify(outputAlternative)}\n`);

// Additional test case
const input2 = ['apple', 'banana', 'apple', 'cherry', 'apple'];
const query2 = ['apple', 'banana', 'grape'];
const output2 = countOccurrences(input2, query2);
console.log(`INPUT = [${input2.map((w) => `'${w}'`).join(', ')}]`);
console.log(`QUERY = [${query2.map((w) => `'${w}'`).join(', ')}]`);
console.log(`OUTPUT = [${output2.join(', ')}]`);
console.log(`Expected: [3, 1, 0]`);
