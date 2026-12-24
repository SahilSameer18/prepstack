import { example, makeGuide, practice, sources, step } from './authoring.js';
const subpatterns = [{
  id: 'spiral-boundaries',
  title: 'Shrink the unvisited rectangle',
  when: 'Visit every cell in clockwise spiral order in a rectangular matrix.',
  think: 'Keep top, bottom, left and right boundaries. After each side, shrink its boundary and check before visiting an opposite side.',
  why: 'The remaining unvisited cells form the inner rectangle; boundary guards prevent visiting a single row or column twice.',
  fails: 'Without the second pair of guards, a one-row or one-column matrix can repeat cells.',
  costs: 'O(rows × columns) time and result storage; O(1) other state.',
  example: example({
    title: 'Visit a rectangle once',
    input: 'Matrix [[1, 2, 3], [4, 5, 6]]. Boxes show original row-major values.',
    values: [1, 2, 3, 4, 5, 6],
    expected: '[1, 2, 3, 6, 5, 4]',
    columns: ['Side', 'Emitted values'],
    steps: [step(['Top', '1, 2, 3'], [0, 1, 2], 'Remove the top row from the unvisited rectangle.'), step(['Right', '6'], [5], 'Remove the right column.'), step(['Bottom reversed', '5, 4'], [4, 3], 'No unvisited inner rectangle remains.')],
    code: `static List<Integer> spiral(int[][] matrix) {
    List<Integer> result = new ArrayList<>();
    if (matrix.length == 0 || matrix[0].length == 0) return result;
    int top = 0, bottom = matrix.length - 1, left = 0, right = matrix[0].length - 1;
    while (top <= bottom && left <= right) {
        for (int c = left; c <= right; c++) result.add(matrix[top][c]);
        top++;
        for (int r = top; r <= bottom; r++) result.add(matrix[r][right]);
        right--;
        if (top <= bottom) {
            for (int c = right; c >= left; c--) result.add(matrix[bottom][c]);
            bottom--;
        }
        if (left <= right) {
            for (int r = bottom; r >= top; r--) result.add(matrix[r][left]);
            left++;
        }
    }
    return result;
}`
  })
}, {
  id: 'square-rotation',
  title: 'Compose coordinate changes',
  when: 'Rotate a square matrix clockwise in place.',
  think: 'Transpose across the main diagonal, then reverse each row. Trace where one original coordinate goes.',
  why: '(row, column) becomes (column, row), then (column, n - 1 - row), exactly the clockwise mapping.',
  fails: 'A rectangular 2×3 input needs a 3×2 output, so this square in-place method does not apply. A reflection is not the same as a rotation.',
  costs: 'O(n²) time and O(1) extra space. This method mutates the square input and rejects non-square rows.',
  example: example({
    title: 'Transpose, then reverse rows',
    input: 'Square [[1, 2], [3, 4]].',
    values: [1, 2, 3, 4],
    expected: '[[3, 1], [4, 2]]',
    columns: ['Stage', 'Matrix'],
    steps: [step(['Transpose', '[[1, 3], [2, 4]]'], [1, 2], 'Swap coordinates across the diagonal.'), step(['Reverse rows', '[[3, 1], [4, 2]]'], [0, 1, 2, 3], 'The composed mapping is clockwise rotation.')],
    code: `static int[][] rotateSquare(int[][] matrix) {
    int n = matrix.length;
    for (int[] row : matrix) if (row.length != n) throw new IllegalArgumentException();
    for (int r = 0; r < n; r++) {
        for (int c = r + 1; c < n; c++) {
            int temporary = matrix[r][c]; matrix[r][c] = matrix[c][r]; matrix[c][r] = temporary;
        }
    }
    for (int[] row : matrix) {
        for (int left = 0, right = n - 1; left < right; left++, right--) {
            int temporary = row[left]; row[left] = row[right]; row[right] = temporary;
        }
    }
    return matrix;
}`
  })
}, {
  id: 'row-column-markers',
  title: 'Separate recording a change from applying it',
  when: 'Every original zero must zero its entire row and column, using constant extra storage.',
  think: 'Use the first row and column as markers, but separately remember whether those two borders originally contained zero.',
  why: 'Recording all original triggers before applying changes prevents a newly written zero from creating a false trigger.',
  fails: 'On [[1, 0], [1, 1]], immediately spreading newly written zeros can wrongly clear the entire matrix.',
  costs: 'O(rows × columns) time, O(1) extra space; rectangular non-null rows, input mutated.',
  example: example({
    title: 'Do not propagate new zeros as original evidence',
    input: '[[1, 0], [1, 1]]. Zero rows/columns containing an original zero.',
    values: [1, 0, 1, 1],
    expected: '[[0, 0], [1, 0]]',
    columns: ['Original trigger', 'Changed cells'],
    steps: [step(['(0, 1)', 'Row 0 and column 1'], [1], 'Record the original zero before writing new ones.'), step(['Apply recorded marks', '[[0, 0], [1, 0]]'], [0, 1, 3], 'Cell (1, 0) must remain 1.')],
    code: `static int[][] zeroRowsColumns(int[][] matrix) {
    if (matrix.length == 0 || matrix[0].length == 0) return matrix;
    int rows = matrix.length, columns = matrix[0].length;
    boolean firstRow = false, firstColumn = false;
    for (int c = 0; c < columns; c++) if (matrix[0][c] == 0) firstRow = true;
    for (int r = 0; r < rows; r++) if (matrix[r][0] == 0) firstColumn = true;
    for (int r = 1; r < rows; r++) for (int c = 1; c < columns; c++) {
        if (matrix[r][c] == 0) { matrix[r][0] = 0; matrix[0][c] = 0; }
    }
    for (int r = 1; r < rows; r++) for (int c = 1; c < columns; c++) {
        if (matrix[r][0] == 0 || matrix[0][c] == 0) matrix[r][c] = 0;
    }
    if (firstRow) Arrays.fill(matrix[0], 0);
    if (firstColumn) for (int r = 0; r < rows; r++) matrix[r][0] = 0;
    return matrix;
}`
  })
}, {
  id: 'staircase-search',
  title: 'Eliminate a row or column from a sorted corner',
  when: 'Every row and every column is sorted non-decreasingly.',
  think: 'Start at the top right. A value too large eliminates its column; too small eliminates its row.',
  why: 'All values below the current one in its column are no smaller, while all values left in its row are no larger.',
  fails: 'Rows sorted alone are insufficient: [[1, 5], [2, 3]], target 3, can fool this method. Flattened binary search requires a different global ordering guarantee.',
  costs: 'O(rows + columns) time and O(1) extra space; rectangular input.',
  example: example({
    title: 'Search using both ordering directions',
    input: '[[1, 4, 7], [2, 5, 8]], target 5.',
    values: [1, 4, 7, 2, 5, 8],
    expected: 'true',
    columns: ['Cell', 'Value', 'Decision'],
    steps: [step(['(0, 2)', '7', 'Move left'], [2], 'Column 2 cannot contain 5 below this 7.'), step(['(0, 1)', '4', 'Move down'], [1], 'Row 0 cannot contain 5 to the left.'), step(['(1, 1)', '5', 'Found'], [4], 'The remaining candidate matches.')],
    code: `static boolean staircaseContains(int[][] matrix, int target) {
    if (matrix.length == 0 || matrix[0].length == 0) return false;
    int row = 0, column = matrix[0].length - 1;
    while (row < matrix.length && column >= 0) {
        if (matrix[row][column] == target) return true;
        if (matrix[row][column] > target) column--; else row++;
    }
    return false;
}`
  })
}];
export default makeGuide({
  patternId: 'matrix-traversal',
  goal: 'Model coordinates and unvisited regions before writing nested loops.',
  overview: {
    when: 'Matrix problems may concern visiting cells, changing coordinates, propagating original markers or exploiting order. These require different reasoning.',
    think: 'Draw a small non-square matrix and a single row. Define every boundary and specify which cells still need processing.',
    why: 'A coordinate mapping, region invariant or safe row/column elimination accounts for exactly the required cells.',
    fails: 'Do not assume square shape, global sorted order or that newly written state counts as original input. Marking visited cells also changes mutation and space guarantees.',
    baseline: 'A direct nested scan is often correct and sufficient. More specialized movement needs an additional structure or condition; matrices do not automatically imply graph traversal.'
  },
  terms: [{
    term: 'Row-major',
    meaning: 'List a row from left to right before moving to the next row.'
  }, {
    term: 'Transpose',
    meaning: 'Exchange each cell’s row and column coordinates.'
  }],
  subpatterns,
  partial: {
    question: 'Why record original zero triggers before applying all zero writes?',
    options: ['To avoid treating a new zero as a new original trigger', 'Because all matrices are square'],
    answer: 0,
    explanation: 'Separating observation from mutation preserves the original-input contract. The marker method can handle rectangles.'
  },
  practice: [practice('neetcode-150', 'math-geometry', 'spiral-matrix', 'Spiral Matrix — boundary guards'), practice('neetcode-150', 'math-geometry', 'rotate-image', 'Rotate Image — square condition'), practice('neetcode-150', 'math-geometry', 'set-matrix-zeroes', 'Set Matrix Zeroes — original triggers')],
  sources: [sources.arrays, sources.zeroes, sources.matrixSearch],
  tasks: [{
    prompt: 'Assumption: one-row matrix [[2, 4, 6]]. Visit its cells clockwise from the top left.',
    constraints: ['Visit each cell once.', 'Do not assume at least two rows.'],
    hints: ['The first top-side traversal already visits every cell.', 'Recheck boundaries before an opposite side.'],
    answer: {
      explanation: '[2, 4, 6]. No bottom-side traversal should repeat them.',
      rubric: ['I handled a single row.', 'I visited each cell once.', 'I explained the unvisited region.'],
      next: 'Change the matrix shape and requested transformation.'
    }
  }, {
    prompt: 'Assumption: matrix [[1, 2, 3], [4, 5, 6]]. Rotate it clockwise.',
    constraints: ['The output shape may differ.', 'Explain whether the square in-place method applies.'],
    hints: ['There are 2 rows and 3 columns.', 'The rotated result needs 3 rows and 2 columns.'],
    answer: {
      explanation: 'The result is [[4, 1], [5, 2], [6, 3]]. Use a shape-compatible mapping; the square transpose-and-reverse method cannot be applied unchanged in place.',
      rubric: ['I derived the output dimensions.', 'I mapped coordinates correctly.', 'I stated allocation/mutation costs.'],
      next: 'Now distinguish original triggers from later writes.'
    }
  }, {
    prompt: 'Assumption: [[1, 0], [1, 1]]. Clear the row and column of each original zero.',
    constraints: ['A newly cleared cell is not a new trigger.', 'The matrix is rectangular.'],
    hints: ['Only the original cell (0, 1) triggers clearing.', 'Cell (1, 0) has no original zero in its row or column.'],
    answer: {
      explanation: '[[0, 0], [1, 0]]. Preserve original trigger information before applying writes.',
      rubric: ['I kept observation separate from mutation.', 'I preserved the unaffected cell.', 'I described first-row/column marker handling or a valid extra-space alternative.'],
      next: 'Use the matrix’s actual structure rather than a memorized traversal.'
    }
  }]
});
