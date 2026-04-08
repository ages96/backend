# Algoritma Solutions

A collection of algorithm challenge solutions implemented in TypeScript.

## 📋 Challenges

### 1. **Reverse Alphabet** (`1-reverse-alphabet.ts`)
Reverse the alphabet characters in a string while keeping numbers at the end.

**Example:**
```
Input: "NEGIE1"
Output: "EIGEN1"
```

**Algorithm:**
- Separate alphabetic characters from numbers
- Reverse the alphabetic characters
- Concatenate reversed alphabets with numbers

---

### 2. **Longest Word** (`2-longest-word.ts`)
Find the longest word in a sentence.

**Example:**
```
Input: "Saya sangat senang mengerjakan soal algoritma"
Output: "mengerjakan" (11 characters)
```

**Algorithm:**
- Split the sentence into words
- Compare word lengths
- Return the word with maximum length

---

### 3. **Count Word Occurrences** (`3-count-occurrences.ts`)
Given INPUT and QUERY arrays, count how many times each query word appears in the input array.

**Example:**
```
INPUT = ['xc', 'dz', 'bbb', 'dz']
QUERY = ['bbb', 'ac', 'dz']
OUTPUT = [1, 0, 2]
```

**Algorithm:**
- For each word in QUERY
- Count occurrences in INPUT array
- Return count array

---

### 4. **Diagonal Matrix Difference** (`4-diagonal-difference.ts`)
Calculate the difference between the sum of the primary diagonal and secondary diagonal of an NxN matrix.

**Example:**
```
Matrix = [[1, 2, 0], [4, 5, 6], [7, 8, 9]]
Primary diagonal = 1 + 5 + 9 = 15
Secondary diagonal = 0 + 5 + 7 = 12
Result = |15 - 12| = 3
```

**Algorithm:**
- Iterate through matrix rows
- Sum elements from primary diagonal (i, i)
- Sum elements from secondary diagonal (i, n-1-i)
- Return absolute difference

---

## 🛠️ Setup

```bash
npm install
```

## 🏃 Running Solutions

```bash
# Run individual challenge
npm run test:1      # Reverse Alphabet
npm run test:2      # Longest Word
npm run test:3      # Count Occurrences
npm run test:4      # Diagonal Difference

# Run all challenges
npm run test:all
```

## 📊 Complexity Analysis

| Challenge | Time Complexity | Space Complexity |
|-----------|-----------------|-----------------|
| Reverse Alphabet | O(n) | O(n) |
| Longest Word | O(n*m) | O(n*m) |
| Count Occurrences | O(q*i) | O(q) |
| Diagonal Difference | O(n) | O(1) |

Where:
- n = length of input string/array
- m = average word length
- q = query array length
- i = input array length

## 📝 Notes

All solutions include:
- Clear, commented code
- Multiple test cases
- Expected vs actual output
- Edge case handling

## 📄 License

Open source - Educational use

**Version**: 1.0.0
