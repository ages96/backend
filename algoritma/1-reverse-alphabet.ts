/**
 * ALGORITMA 1: Reverse Alphabet with Numbers at End
 * Reverse alphabet characters in a string while keeping numbers at the end
 * Example: "NEGIE1" -> "EIGEN1"
 */

function reverseAlphabet(str: string): string {
  // Separate alphabets and numbers
  const alphabets = str.replace(/\d/g, '');
  const numbers = str.replace(/[^\d]/g, '');

  // Reverse alphabets
  const reversedAlphabets = alphabets.split('').reverse().join('');

  // Combine reversed alphabets with numbers
  return reversedAlphabets + numbers;
}

// Test cases
console.log('=== ALGORITMA 1: Reverse Alphabet ===');
console.log(`Input: "NEGIE1"`);
console.log(`Output: "${reverseAlphabet('NEGIE1')}"`);
console.log(`Expected: "EIGEN1"\n`);

console.log(`Input: "ABC123"`);
console.log(`Output: "${reverseAlphabet('ABC123')}"`);
console.log(`Expected: "CBA123"\n`);

console.log(`Input: "hello5world"`);
console.log(`Output: "${reverseAlphabet('hello5world')}"`);
console.log(`Expected: "dlrowolleh5"\n`);
