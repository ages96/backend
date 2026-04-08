/**
 * ALGORITMA 2: Find Longest Word
 * Find the longest word in a sentence
 * Example: "Saya sangat senang mengerjakan soal algoritma" -> "mengerjakan" (11 characters)
 */

function longestWord(sentence: string): { word: string; length: number } {
  // Split sentence into words
  const words = sentence.split(' ');

  // Find the longest word
  let longest = words[0];

  for (const word of words) {
    if (word.length > longest.length) {
      longest = word;
    }
  }

  return {
    word: longest,
    length: longest.length,
  };
}

// Test cases
console.log('=== ALGORITMA 2: Longest Word ===');

const sentence1 = 'Saya sangat senang mengerjakan soal algoritma';
const result1 = longestWord(sentence1);
console.log(`Input: "${sentence1}"`);
console.log(`Output: "${result1.word}": ${result1.length} characters`);
console.log(`Expected: "mengerjakan": 11 characters\n`);

const sentence2 = 'The quick brown fox jumps';
const result2 = longestWord(sentence2);
console.log(`Input: "${sentence2}"`);
console.log(`Output: "${result2.word}": ${result2.length} characters\n`);

const sentence3 = 'I am learning programming';
const result3 = longestWord(sentence3);
console.log(`Input: "${sentence3}"`);
console.log(`Output: "${result3.word}": ${result3.length} characters`);
