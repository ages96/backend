/**
 * ALGORITMA 4: Diagonal Matrix Difference
 * Calculate the difference between the sum of primary diagonal and secondary diagonal
 * Example:
 * Matrix = [[1, 2, 0], [4, 5, 6], [7, 8, 9]]
 * Primary diagonal = 1 + 5 + 9 = 15
 * Secondary diagonal = 0 + 5 + 7 = 12
 * Result = 15 - 12 = 3
 */

function diagonalDifference(matrix: number[][]): number {
  let primaryDiagonalSum = 0;
  let secondaryDiagonalSum = 0;

  const n = matrix.length;

  for (let i = 0; i < n; i++) {
    // Primary diagonal (top-left to bottom-right)
    primaryDiagonalSum += matrix[i][i];

    // Secondary diagonal (top-right to bottom-left)
    secondaryDiagonalSum += matrix[i][n - 1 - i];
  }

  return Math.abs(primaryDiagonalSum - secondaryDiagonalSum);
}

// Test cases
console.log('=== ALGORITMA 4: Diagonal Matrix Difference ===');

const matrix1 = [
  [1, 2, 0],
  [4, 5, 6],
  [7, 8, 9],
];

console.log(`Matrix:`);
matrix1.forEach((row) => console.log(`  [${row.join(', ')}]`));

let primarySum = 0,
  secondarySum = 0;
matrix1.forEach((row, i) => {
  const n = matrix1.length;
  primarySum += matrix1[i][i];
  secondarySum += matrix1[i][n - 1 - i];
});

console.log(`Primary diagonal (top-left to bottom-right): ${matrix1[0][0]} + ${matrix1[1][1]} + ${matrix1[2][2]} = ${primarySum}`);
console.log(`Secondary diagonal (top-right to bottom-left): ${matrix1[0][2]} + ${matrix1[1][1]} + ${matrix1[2][0]} = ${secondarySum}`);
console.log(`Difference: ${primarySum} - ${secondarySum} = ${primarySum - secondarySum}`);
console.log(`Output: ${diagonalDifference(matrix1)}`);
console.log(`Expected: 3\n`);

// Additional test case
const matrix2 = [
  [1, 2, 3, 4],
  [5, 6, 7, 8],
  [9, 10, 11, 12],
  [13, 14, 15, 16],
];

console.log(`Matrix 2:`);
matrix2.forEach((row) => console.log(`  [${row.join(', ')}]`));
console.log(`Output: ${diagonalDifference(matrix2)}\n`);

// Test with 1x1 matrix
const matrix3 = [[5]];
console.log(`Matrix 3 (1x1):`);
matrix3.forEach((row) => console.log(`  [${row.join(', ')}]`));
console.log(`Output: ${diagonalDifference(matrix3)}`);
console.log(`Expected: 0 (both diagonals have the same element)`);
