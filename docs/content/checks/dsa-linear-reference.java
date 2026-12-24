import java.util.*;
import java.math.BigInteger;

// Deliberately direct references for the authored snippets. The Node checker
// generates DsaLinearCheck from the exact displayed code, then compiles both.
class DsaLinearReference extends DsaLinearCheck {
    static long checks;
    static int arrayCases, stringCases, intervalCases, matrixCases;
    static final Random random = new Random(20261224L);
    static final Map<String, Long> counts = new TreeMap<>();

    static String render(Object value) {
        if (value instanceof int[] a) return Arrays.toString(a);
        if (value instanceof long[] a) return Arrays.toString(a);
        if (value instanceof Object[] a) return Arrays.deepToString(a);
        if (value instanceof OptionalInt a) return a.isPresent() ? Integer.toString(a.getAsInt()) : "none";
        return String.valueOf(value);
    }
    static void eq(Object actual, Object expected, String label) {
        checks++;
        counts.merge(label, 1L, Long::sum);
        if (!Objects.deepEquals(actual, expected)) {
            throw new AssertionError(label + ": " + render(actual) + " != " + render(expected));
        }
    }
    static int[] sorted(int[] input) {
        int[] result = input.clone(); Arrays.sort(result); return result;
    }
    static int[][] copy(int[][] input) {
        return Arrays.stream(input).map(row -> row.clone()).toArray(int[][]::new);
    }
    static void pair(int[] result, int[] input, long target, String label) {
        boolean exists = false;
        for (int i = 0; i < input.length; i++) for (int j = i + 1; j < input.length; j++) {
            if ((long) input[i] + input[j] == target) exists = true;
        }
        eq(result.length == 2, exists, label + " existence");
        if (result.length == 2) {
            eq(result[0] >= 0 && result[0] < result[1] && result[1] < input.length, true, label + " indices");
            eq((long) input[result[0]] + input[result[1]], target, label + " sum");
        } else eq(result.length, 0, label + " empty result");
    }
    static Set<String> tripleValues(int[] input) {
        Set<String> result = new TreeSet<>();
        for (int i = 0; i < input.length; i++) for (int j = i + 1; j < input.length; j++) for (int k = j + 1; k < input.length; k++) {
            if ((long) input[i] + input[j] + input[k] == 0) result.add(Arrays.toString(sorted(new int[]{input[i], input[j], input[k]})));
        }
        return result;
    }
    static void arrays(int[] input) {
        arrayCases++;
        int[] original = input.clone(), ordered = sorted(input);
        long total = 0, pairs = 0, inversionsExpected = 0;
        Set<Integer> distinct = new TreeSet<>();
        Map<Integer, Integer> frequencies = new HashMap<>();
        for (int value : input) { total += value; distinct.add(value); frequencies.merge(value, 1, Integer::sum); }
        for (int i = 0; i < input.length; i++) for (int j = i + 1; j < input.length; j++) {
            if (input[i] == input[j]) pairs++;
            if (input[i] > input[j]) inversionsExpected++;
        }
        eq(totalAsLong(input), total, "total");
        eq(equalPairs(input), pairs, "equal pairs");
        eq(inversions(input), inversionsExpected, "inversions");
        eq(sortedDuplicate(input), distinct.size() != input.length, "sorted duplicate");
        int run = 0, bestRun = 0;
        Integer previous = null;
        for (int value : distinct) {
            run = previous != null && (long) value - previous == 1 ? run + 1 : 1;
            bestRun = Math.max(bestRun, run); previous = value;
        }
        eq(longestRun(input), bestRun, "value runs");
        int[] nonzero = Arrays.stream(input).filter(value -> value != 0).toArray();
        int[] kept = input.clone(); int keptLength = keepNonzero(kept);
        eq(keptLength, nonzero.length, "filter length");
        eq(Arrays.copyOf(kept, keptLength), nonzero, "stable prefix");
        int[] unique = ordered.clone(); int uniqueLength = uniqueSorted(unique);
        eq(uniqueLength, distinct.size(), "dedup length");
        eq(Arrays.copyOf(unique, uniqueLength), distinct.stream().mapToInt(Integer::intValue).toArray(), "dedup prefix");
        if (Arrays.stream(input).allMatch(value -> value >= 0 && value <= 2)) {
            eq(threeWay(input.clone()), ordered, "three-way partition");
        }
        Set<String> triples = new TreeSet<>();
        List<List<Integer>> actualTriples = zeroTriples(input);
        for (List<Integer> triple : actualTriples) triples.add(triple.toString());
        eq(triples.size(), actualTriples.size(), "unique triples");
        eq(triples, tripleValues(input), "triple values");
        for (int target = -3; target <= 3; target++) {
            int first = -1, occurrences = 0, lower = ordered.length, upper = ordered.length;
            long ranges = 0;
            for (int i = 0; i < input.length; i++) {
                if (input[i] == target) { if (first < 0) first = i; occurrences++; }
                long sum = 0;
                for (int j = i; j < input.length; j++) { sum += input[j]; if (sum == target) ranges++; }
                if (lower == ordered.length && ordered[i] >= target) lower = i;
                if (upper == ordered.length && ordered[i] > target) upper = i;
            }
            eq(firstMatch(input, target), first, "first position");
            eq(countMatches(input, target), occurrences, "count occurrences");
            eq(targetRanges(input, target), ranges, "target ranges");
            eq(equalRange(ordered, target), new int[]{lower, upper}, "binary boundaries");
            pair(hashPair(input, target), input, target, "hash pair");
            pair(findPair(ordered, target), ordered, target, "sorted pair");
        }
        for (int left = 0; left <= input.length; left++) {
            long sum = 0;
            for (int right = left; right <= input.length; right++) {
                if (right > left) sum += input[right - 1];
                eq(rangeSum(input, left, right), sum, "static range");
            }
        }
        for (int k = 1; k <= input.length; k++) {
            long bestSum = Long.MIN_VALUE;
            int[] distinctCounts = new int[input.length - k + 1], maxima = new int[distinctCounts.length];
            for (int start = 0; start + k <= input.length; start++) {
                Set<Integer> values = new HashSet<>(); long sum = 0; int maximum = Integer.MIN_VALUE;
                for (int i = start; i < start + k; i++) { sum += input[i]; values.add(input[i]); maximum = Math.max(maximum, input[i]); }
                bestSum = Math.max(bestSum, sum); distinctCounts[start] = values.size(); maxima[start] = maximum;
            }
            eq(maxWindowSum(input, k), bestSum, "fixed sum");
            eq(fixedDistinct(input, k), distinctCounts, "fixed distinct");
            eq(windowMaxima(input, k), maxima, "window maxima");
        }
        for (int k = 0; k <= 3; k++) {
            int longest = 0; long exact = 0, atMost = 0;
            for (int left = 0; left < input.length; left++) {
                Set<Integer> values = new HashSet<>();
                for (int right = left; right < input.length; right++) {
                    values.add(input[right]);
                    if (values.size() <= k) { longest = Math.max(longest, right - left + 1); atMost++; }
                    if (values.size() == k) exact++;
                }
            }
            eq(longestAtMost(input, k), longest, "longest distinct");
            eq(atMostDistinctRanges(input, k), atMost, "at-most count");
            eq(exactlyDistinct(input, k), exact, "exactly count");
        }
        for (int target = 1; target <= 5; target++) {
            int best = input.length + 1;
            for (int left = 0; left < input.length; left++) {
                long sum = 0;
                for (int right = left; right < input.length; right++) {
                    sum += input[right]; if (sum >= target) best = Math.min(best, right - left + 1);
                }
            }
            int expected = best <= input.length ? best : 0;
            eq(shortestSigned(input, target), expected, "signed shortest");
            if (Arrays.stream(input).allMatch(value -> value >= 0)) eq(shortestNonnegative(input, target), expected, "nonnegative shortest");
        }
        int[] next = new int[input.length]; Arrays.fill(next, -1);
        for (int i = 0; i < input.length; i++) for (int j = i + 1; j < input.length; j++) {
            if (input[j] > input[i]) { next[i] = j; break; }
        }
        eq(nextGreaterIndices(input), next, "next strict greater");
        OptionalInt winner = OptionalInt.empty();
        List<Integer> thirds = new ArrayList<>();
        for (Map.Entry<Integer, Integer> entry : frequencies.entrySet()) {
            if (entry.getValue() > input.length / 2) winner = OptionalInt.of(entry.getKey());
            if (entry.getValue() > input.length / 3) thirds.add(entry.getKey());
        }
        thirds.sort(Integer::compare);
        eq(majority(input), winner, "majority verification");
        eq(frequentThirds(input), thirds, "n/3 verification");
        BigInteger[] products = new BigInteger[input.length];
        long profit = 0;
        for (int i = 0; i < input.length; i++) {
            products[i] = BigInteger.ONE;
            for (int j = 0; j < input.length; j++) if (i != j) products[i] = products[i].multiply(BigInteger.valueOf(input[j]));
            for (int j = i + 1; j < input.length; j++) profit = Math.max(profit, (long) input[j] - input[i]);
        }
        eq(productsExcept(input), products, "product excluding position");
        // Price differences also work on signed values; the guide uses nonnegative prices.
        eq(oneTradeProfit(input), profit, "time-ordered pair difference");
        for (int k = 0; k < input.length; k++) {
            int[] selected = input.clone();
            eq(selectRank(selected, k), ordered[k], "selection rank");
            eq(sorted(selected), ordered, "selection permutation");
        }
        if (input.length > 0) {
            long sumBest = Long.MIN_VALUE; BigInteger productBest = null;
            for (int left = 0; left < input.length; left++) {
                long sum = 0; BigInteger product = BigInteger.ONE;
                for (int right = left; right < input.length; right++) {
                    sum += input[right]; sumBest = Math.max(sumBest, sum);
                    product = product.multiply(BigInteger.valueOf(input[right]));
                    if (productBest == null || product.compareTo(productBest) > 0) productBest = product;
                }
            }
            eq(maximumSum(input), sumBest, "nonempty maximum sum");
            eq(maximumProduct(input), productBest, "exact maximum product");
        }
        if (Arrays.stream(input).allMatch(value -> value >= 0)) nonnegative(input);
        eq(input, original, "original input preserved");
        eq(ordered, sorted(original), "sorted pair input preserved");
    }
    static void enumerate(int[] values, int position) {
        if (position == values.length) { arrays(values); return; }
        for (int value = -2; value <= 2; value++) { values[position] = value; enumerate(values, position + 1); }
    }
    static void nonnegative(int[] values) {
        long container = 0, water = 0;
        for (int i = 0; i < values.length; i++) {
            int leftMax = 0, rightMax = 0;
            for (int j = 0; j <= i; j++) leftMax = Math.max(leftMax, values[j]);
            for (int j = i; j < values.length; j++) rightMax = Math.max(rightMax, values[j]);
            water += Math.min(leftMax, rightMax) - values[i];
            for (int j = i + 1; j < values.length; j++) container = Math.max(container, (long) (j - i) * Math.min(values[i], values[j]));
        }
        eq(containerArea(values), container, "container pair enumeration");
        eq(trappedWater(values), water, "rainwater per-position bounds");
        long rectangle = 0;
        for (int left = 0; left < values.length; left++) {
            int minimum = Integer.MAX_VALUE;
            for (int right = left; right < values.length; right++) {
                minimum = Math.min(minimum, values[right]); rectangle = Math.max(rectangle, (long) minimum * (right - left + 1));
            }
        }
        eq(histogramArea(values), rectangle, "histogram enumeration");
        int[] distance = new int[values.length]; Arrays.fill(distance, -1);
        if (values.length > 0) distance[0] = 0;
        for (int i = 0; i < values.length; i++) if (distance[i] >= 0) {
            for (int j = i + 1; j < values.length && j <= i + values[i]; j++) {
                if (distance[j] < 0 || distance[j] > distance[i] + 1) distance[j] = distance[i] + 1;
            }
        }
        int expectedSteps = values.length == 0 ? -1 : distance[values.length - 1];
        eq(canReach(values), expectedSteps >= 0, "reachability enumeration");
        eq(minimumJumps(values), expectedSteps, "jump shortest path");
        for (int days = 1; days <= values.length + 1; days++) {
            long best = values.length == 0 ? 0 : Long.MAX_VALUE;
            int cuts = values.length == 0 ? 1 : 1 << (values.length - 1);
            for (int mask = 0; mask < cuts; mask++) {
                if (Integer.bitCount(mask) + 1 > days) continue;
                long current = 0, maximum = 0;
                for (int i = 0; i < values.length; i++) {
                    current += values[i];
                    if (i == values.length - 1 || (mask & (1 << i)) != 0) { maximum = Math.max(maximum, current); current = 0; }
                }
                best = Math.min(best, maximum);
            }
            eq(shippingCapacity(values, days), best, "capacity cut enumeration");
        }
        for (int target = 0; target < values.length; target++) {
            long finish = 0; int turns = values[target];
            if (turns > 0) for (int i = 0; i < values.length; i++) finish += Math.min(values[i], i <= target ? turns : turns - 1);
            eq(queueFinish(values, target), finish, "queue closed-form reference");
        }
    }

    static String word(int maximum) {
        StringBuilder result = new StringBuilder();
        int length = random.nextInt(maximum + 1);
        for (int i = 0; i < length; i++) result.append((char) ('a' + random.nextInt(3)));
        return result.toString();
    }
    static boolean covers(String candidate, String required) {
        Map<Character, Integer> count = new HashMap<>();
        for (char c : candidate.toCharArray()) count.merge(c, 1, Integer::sum);
        for (char c : required.toCharArray()) {
            int next = count.getOrDefault(c, 0) - 1;
            if (next < 0) return false;
            count.put(c, next);
        }
        return true;
    }
    static Set<String> grouped(List<List<String>> groups) {
        Set<String> normalized = new TreeSet<>();
        for (List<String> group : groups) { List<String> ordered = new ArrayList<>(group); Collections.sort(ordered); normalized.add(ordered.toString()); }
        return normalized;
    }
    record Expression(List<String> tokens, long value) {}
    static Expression expression(int depth) {
        if (depth == 0) { long value = random.nextInt(11) - 5; return new Expression(List.of(Long.toString(value)), value); }
        Expression left = expression(depth - 1), right = expression(depth - 1);
        String operator = new String[]{"+", "-", "*", "/"}[random.nextInt(4)];
        if (operator.equals("/") && right.value == 0) operator = "+";
        long value = switch (operator) {
            case "+" -> left.value + right.value;
            case "-" -> left.value - right.value;
            case "*" -> left.value * right.value;
            default -> left.value / right.value;
        };
        List<String> tokens = new ArrayList<>(left.tokens); tokens.addAll(right.tokens); tokens.add(operator);
        return new Expression(tokens, value);
    }
    static void strings() {
        for (int trial = 0; trial < 1000; trial++) {
            stringCases++;
            String text = word(8), wanted = word(4);
            int uniqueLength = 0;
            for (int left = 0; left < text.length(); left++) {
                Set<Character> seen = new HashSet<>();
                for (int right = left; right < text.length() && seen.add(text.charAt(right)); right++) uniqueLength = Math.max(uniqueLength, right - left + 1);
            }
            eq(longestUnique(text), uniqueLength, "unique substring enumeration");
            eq(exactPalindrome(text), text.equals(new StringBuilder(text).reverse().toString()), "palindrome reverse reference");
            boolean permutation = wanted.isEmpty();
            char[] signature = wanted.toCharArray(); Arrays.sort(signature);
            for (int left = 0; left + wanted.length() <= text.length(); left++) {
                char[] part = text.substring(left, left + wanted.length()).toCharArray(); Arrays.sort(part);
                if (Arrays.equals(signature, part)) permutation = true;
            }
            eq(containsPermutation(text, wanted), permutation, "permutation enumeration");
            String best = null;
            if (wanted.isEmpty()) best = "";
            else for (int left = 0; left < text.length(); left++) for (int right = left + 1; right <= text.length(); right++) {
                String part = text.substring(left, right);
                if (covers(part, wanted) && (best == null || part.length() < best.length())) best = part;
            }
            eq(minimumCover(text, wanted), best == null ? "" : best, "cover enumeration");
            String[] words = new String[random.nextInt(7)];
            Map<String, List<String>> expectedGroups = new HashMap<>();
            for (int i = 0; i < words.length; i++) {
                words[i] = word(4); char[] key = words[i].toCharArray(); Arrays.sort(key);
                expectedGroups.computeIfAbsent(new String(key), ignored -> new ArrayList<>()).add(words[i]);
            }
            eq(grouped(groupWords(words)), grouped(new ArrayList<>(expectedGroups.values())), "grouping sorted-key reference");
            Expression tree = expression(random.nextInt(4));
            eq(evaluatePostfix(tree.tokens.toArray(String[]::new)), tree.value, "expression-tree reference");
            StringBuilder brackets = new StringBuilder();
            String alphabet = "()[]{}";
            for (int i = random.nextInt(9); i > 0; i--) brackets.append(alphabet.charAt(random.nextInt(alphabet.length())));
            String reduced = brackets.toString(), previous;
            do { previous = reduced; reduced = reduced.replace("()", "").replace("[]", "").replace("{}", ""); } while (!reduced.equals(previous));
            eq(balancedBrackets(brackets.toString()), reduced.isEmpty(), "bracket reduction reference");
        }
    }

    static int[][] refMerged(int[][] intervals) {
        boolean[] seen = new boolean[intervals.length];
        List<int[]> components = new ArrayList<>();
        for (int start = 0; start < intervals.length; start++) if (!seen[start]) {
            int low = intervals[start][0], high = intervals[start][1];
            Deque<Integer> queue = new ArrayDeque<>(); queue.add(start); seen[start] = true;
            while (!queue.isEmpty()) {
                int i = queue.remove(); low = Math.min(low, intervals[i][0]); high = Math.max(high, intervals[i][1]);
                for (int j = 0; j < intervals.length; j++) {
                    if (!seen[j] && intervals[i][0] <= intervals[j][1] && intervals[j][0] <= intervals[i][1]) { seen[j] = true; queue.add(j); }
                }
            }
            components.add(new int[]{low, high});
        }
        components.sort(Comparator.comparingInt(row -> row[0]));
        return components.toArray(int[][]::new);
    }
    static void intervalsAndUpdates() {
        for (int trial = 0; trial < 800; trial++) {
            intervalCases++;
            int[][] intervals = new int[random.nextInt(8)][2];
            for (int[] interval : intervals) { interval[0] = random.nextInt(7) - 3; interval[1] = interval[0] + random.nextInt(5); }
            int[][] original = copy(intervals);
            eq(mergeClosed(intervals), refMerged(intervals), "closed interval components");
            long coverage = 0;
            for (int x = -3; x < 8; x++) {
                boolean covered = false;
                for (int[] interval : intervals) if (interval[0] <= x && x + 1 <= interval[1]) covered = true;
                if (covered) coverage++;
            }
            eq(coveredLength(intervals), coverage, "union unit-segment reference");
            int peak = 0;
            for (int[] point : intervals) {
                int active = 0;
                for (int[] interval : intervals) if (interval[0] <= point[0] && point[0] < interval[1]) active++;
                peak = Math.max(peak, active);
            }
            eq(peakConcurrent(intervals), peak, "occupancy enumeration");
            int[][] positive = Arrays.stream(intervals).filter(row -> row[0] < row[1]).toArray(int[][]::new);
            int optimum = 0;
            for (int mask = 0; mask < (1 << positive.length); mask++) {
                List<int[]> selected = new ArrayList<>();
                for (int i = 0; i < positive.length; i++) if ((mask & (1 << i)) != 0) selected.add(positive[i]);
                selected.sort(Comparator.comparingInt(row -> row[0]));
                boolean compatible = true;
                for (int i = 1; i < selected.size(); i++) if (selected.get(i)[0] < selected.get(i - 1)[1]) compatible = false;
                if (compatible) optimum = Math.max(optimum, selected.size());
            }
            eq(mostCompatible(positive), optimum, "activity subset enumeration");
            eq(intervals, original, "interval input preserved");
            int n = random.nextInt(7);
            int[][] updates = new int[random.nextInt(9)][3];
            long[] expected = new long[n];
            for (int[] update : updates) {
                update[0] = random.nextInt(n + 1); update[1] = update[0] + random.nextInt(n - update[0] + 1); update[2] = random.nextInt(7) - 3;
                for (int i = update[0]; i < update[1]; i++) expected[i] += update[2];
            }
            eq(rangeAdd(n, updates), expected, "range-add direct reference");
        }
    }

    static List<Integer> refSpiral(int[][] matrix) {
        List<Integer> result = new ArrayList<>();
        int rows = matrix.length, columns = rows == 0 ? 0 : matrix[0].length;
        if (rows == 0 || columns == 0) return result;
        boolean[][] visited = new boolean[rows][columns];
        int[] dr = {0,1,0,-1}, dc = {1,0,-1,0};
        int row = 0, column = 0, direction = 0;
        for (int step = 0; step < rows * columns; step++) {
            result.add(matrix[row][column]); visited[row][column] = true;
            int nextRow = row + dr[direction], nextColumn = column + dc[direction];
            if (nextRow < 0 || nextRow >= rows || nextColumn < 0 || nextColumn >= columns || visited[nextRow][nextColumn]) direction = (direction + 1) % 4;
            row += dr[direction]; column += dc[direction];
        }
        return result;
    }
    static void matrices() {
        for (int trial = 0; trial < 600; trial++) {
            matrixCases++;
            int rows = random.nextInt(5), columns = random.nextInt(5);
            int[][] matrix = new int[rows][columns];
            for (int[] row : matrix) for (int c = 0; c < columns; c++) row[c] = random.nextInt(5) - 2;
            int[][] original = copy(matrix);
            eq(spiral(matrix), refSpiral(matrix), "spiral visited-cell reference");
            boolean[] clearRows = new boolean[rows], clearColumns = new boolean[columns];
            for (int r = 0; r < rows; r++) for (int c = 0; c < columns; c++) if (matrix[r][c] == 0) { clearRows[r] = true; clearColumns[c] = true; }
            int[][] zeroed = copy(matrix);
            for (int r = 0; r < rows; r++) for (int c = 0; c < columns; c++) if (clearRows[r] || clearColumns[c]) zeroed[r][c] = 0;
            eq(zeroRowsColumns(copy(matrix)), zeroed, "matrix original-marker reference");
            for (int query = 0; query < 5; query++) {
                int top = random.nextInt(rows + 1), bottom = top + random.nextInt(rows - top + 1);
                int usableColumns = rows == 0 ? 0 : columns;
                int left = random.nextInt(usableColumns + 1), right = left + random.nextInt(usableColumns - left + 1);
                long sum = 0;
                for (int r = top; r < bottom; r++) for (int c = left; c < right; c++) sum += matrix[r][c];
                eq(rectangleSum(matrix, top, left, bottom, right), sum, "rectangle direct sum");
            }
            if (rows == columns) {
                int[][] rotated = new int[rows][columns];
                for (int r = 0; r < rows; r++) for (int c = 0; c < columns; c++) rotated[c][rows - 1 - r] = matrix[r][c];
                int[][] actual = copy(matrix); eq(rotateSquare(actual), rotated, "rotation coordinate map");
                rotateSquare(actual); rotateSquare(actual); rotateSquare(actual);
                eq(actual, matrix, "four rotations restore input");
            }
            int[][] ordered = new int[rows][columns];
            for (int r = 0; r < rows; r++) for (int c = 0; c < columns; c++) {
                int previous = Math.max(r == 0 ? -5 : ordered[r - 1][c], c == 0 ? -5 : ordered[r][c - 1]);
                ordered[r][c] = previous + random.nextInt(3);
            }
            for (int target = -6; target <= 8; target++) {
                boolean exists = false;
                for (int[] row : ordered) for (int value : row) if (value == target) exists = true;
                eq(staircaseContains(ordered, target), exists, "staircase linear reference");
            }
            eq(matrix, original, "matrix read-only examples preserved input");
            int[][] global = new int[rows][columns];
            for (int r = 0; r < rows; r++) for (int c = 0; c < columns; c++) global[r][c] = (r * columns + c) * 2 - 5;
            int[][] globalBefore = copy(global);
            for (int target = -6; target <= rows * columns * 2; target++) {
                boolean exists = false;
                for (int[] row : global) for (int value : row) if (value == target) exists = true;
                eq(rowMajorContains(global, target), exists, "row-major linear reference");
            }
            eq(global, globalBefore, "row-major input preserved");
        }
    }
    static void boundaries() {
        eq(longestUnique("abba"), 2, "left boundary never moves backwards");
        eq(firstTrue(new boolean[]{true,false,true}), 2, "documented invalid-domain predicate result");
        eq(rowMajorContains(new int[][]{{1,4},{2,5}},4), false, "documented invalid-domain flattened order");
        eq(oneTradeProfit(new int[]{9,1}), 0L, "sale must follow buy");
        eq(oneTradeProfit(new int[]{0,Integer.MAX_VALUE}), 2147483647L, "wide price difference");
        eq(containerArea(new int[]{Integer.MAX_VALUE,0,Integer.MAX_VALUE}), 4294967294L, "wide container area");
        eq(trappedWater(new int[]{Integer.MAX_VALUE,0,0,Integer.MAX_VALUE}), 4294967294L, "wide water total");
        eq(productsExcept(new int[]{Integer.MAX_VALUE,Integer.MAX_VALUE,Integer.MAX_VALUE}), new BigInteger[]{new BigInteger("4611686014132420609"),new BigInteger("4611686014132420609"),new BigInteger("4611686014132420609")}, "wide exact prefix products");
        int[] extremes = {Integer.MIN_VALUE, 0, Integer.MAX_VALUE};
        eq(totalAsLong(new int[]{Integer.MAX_VALUE, 1}), 2147483648L, "wide sum");
        pair(hashPair(extremes, -1), extremes, -1, "wide pair");
        eq(longestRun(new int[]{Integer.MIN_VALUE, Integer.MAX_VALUE}), 1, "run wraparound guard");
        eq(coveredLength(new int[][]{{Integer.MIN_VALUE, Integer.MAX_VALUE}}), 4294967295L, "wide interval subtraction");
        eq(histogramArea(new int[]{Integer.MAX_VALUE, Integer.MAX_VALUE}), 4294967294L, "wide area multiplication");
        eq(shippingCapacity(new int[]{Integer.MAX_VALUE, Integer.MAX_VALUE}, 1), 4294967294L, "wide capacity");
        eq(shortestNonnegative(new int[]{1,-1,5},5), 3, "documented invalid-domain sum-window result");
        eq(shortestSigned(new int[]{1,-1,5},5), 1, "signed alternative");
        eq(rotatedIndex(new int[]{3,1,3,3,3},1), -1, "documented invalid-domain rotation result");
        eq(staircaseContains(new int[][]{{1,5},{2,3}},3), false, "documented invalid-domain matrix result");
        for (int n = 0; n <= 8; n++) for (int boundary = 0; boundary <= n; boundary++) {
            boolean[] decisions = new boolean[n]; Arrays.fill(decisions, boundary, n, true);
            eq(firstTrue(decisions), boundary, "monotone sentinel boundaries");
        }
        for (int n = 0; n <= 6; n++) {
            int[] increasing = new int[n]; for (int i = 0; i < n; i++) increasing[i] = 3 * i - 5;
            for (int cut = 0; cut < Math.max(n,1); cut++) {
                int[] rotated = new int[n]; for (int i = 0; i < n; i++) rotated[i] = increasing[(i + cut) % n];
                for (int target = -6; target <= 12; target++) {
                    int expected = -1; for (int i = 0; i < n; i++) if (rotated[i] == target) expected = i;
                    eq(rotatedIndex(rotated,target),expected,"distinct rotations");
                }
            }
        }
        for (int trial = 0; trial < 500; trial++) {
            int[] left = new int[random.nextInt(7)], right = new int[random.nextInt(7)];
            for (int i = 0; i < left.length; i++) left[i] = random.nextInt(7) - 3;
            for (int i = 0; i < right.length; i++) right[i] = random.nextInt(7) - 3;
            left = sorted(left); right = sorted(right);
            int[] together = new int[left.length + right.length];
            System.arraycopy(left,0,together,0,left.length); System.arraycopy(right,0,together,left.length,right.length);
            eq(mergeOrdered(left,right),sorted(together),"merge concatenation reference");
        }
        Runnable[] invalid = {
            () -> maxWindowSum(new int[]{1},0), () -> windowMaxima(new int[]{1},2),
            () -> fixedDistinct(new int[]{1},-1), () -> selectRank(new int[0],0),
            () -> maximumSum(new int[0]), () -> maximumProduct(new int[0]),
            () -> shippingCapacity(new int[]{1},0), () -> rotateSquare(new int[][]{{1,2,3},{4,5,6}})
        };
        for (Runnable action : invalid) {
            boolean threw = false; try { action.run(); } catch (IllegalArgumentException expected) { threw = true; }
            eq(threw,true,"invalid-condition rejection");
        }
    }
    static void practiceArithmetic() {
        // Explicitly check the numeric/string answers in all 45 authored tasks.
        // Explanation quality and learner-written approaches remain self-reviewed.
        eq(findPair(new int[]{0,2,2,6,9},4),new int[]{1,2},"task 001");
        eq(hashPair(new int[]{5,1,4,7},8),new int[]{1,3},"task 002");
        eq(findPair(new int[]{-4,-1,3,6},2),new int[]{0,3},"task 003");
        eq(firstMatch(new int[]{4,9,4},4),0,"task 004");
        int[] matches = java.util.stream.IntStream.range(0,3).filter(i -> new int[]{4,9,4}[i] == 4).toArray();
        eq(matches,new int[]{0,2},"task 005");
        eq(countMatches(new int[]{5,-2,5},5),2,"task 006");
        eq(hashPair(new int[]{9,4,6},10),new int[]{1,2},"task 007");
        eq(equalPairs(new int[]{5,5,5,5}),6L,"task 008");
        eq(groupWords(new String[]{"abb","bab","ab","bba"}),List.of(List.of("abb","bab","bba"),List.of("ab")),"task 009");
        eq(rangeSum(new int[]{4,-1,3,2},1,4),4L,"task 010");
        int[] updated = {2,3};
        eq(rangeSum(updated,0,2),5L,"task 011 before update");
        updated[0] = 9;
        eq(rangeSum(updated,0,2),12L,"task 011 after update");
        eq(targetRanges(new int[]{1,-1,1},1),3L,"task 012");
        int[] compacted = {0,6,0,1};
        int length = keepNonzero(compacted);
        eq(length,2,"task 013 length");
        eq(Arrays.copyOf(compacted,length),new int[]{6,1},"task 013 prefix");
        eq(new ArrayList<>(new LinkedHashSet<>(List.of(2,1,2))),List.of(2,1),"task 014");
        eq(threeWay(new int[]{2,0,1,2,0}),new int[]{0,0,1,2,2},"task 015");
        eq(maxWindowSum(new int[]{-5,-2,-4},2),-6L,"task 016");
        eq(fixedDistinct(new int[]{8,8,1},2),new int[]{1,2},"task 017");
        eq(containsPermutation("cab","ba"),true,"task 018");
        eq(longestAtMost(new int[]{2,2,5,2,7},2),4,"task 019");
        eq(shortestSigned(new int[]{1,-1,5},5),1,"task 020");
        eq(minimumCover("baac","aa"),"aa","task 021");
        eq(selectRank(new int[]{6,1,4,4},2),4,"task 022");
        int[] originalPositions = {6,1,4};
        eq(originalPositions[1] + originalPositions[0],7,"task 023 original positions");
        eq(originalPositions[0] + originalPositions[2],10,"task 023 sorted positions are not original");
        eq(mergeOrdered(new int[]{1,5},new int[]{2,3,5}),new int[]{1,2,3,5,5},"task 024");
        eq(equalRange(new int[]{1,2,2,2,6},2),new int[]{1,4},"task 025");
        eq(firstMatch(new int[]{1,0,1},1),0,"task 026 correct first true");
        eq(firstTrue(new boolean[]{true,false,true}),2,"task 026 unsafe binary answer");
        eq(shippingCapacity(new int[]{3,1,4},2),4L,"task 027");
        eq(balancedBrackets("([)]"),false,"task 028");
        eq(evaluatePostfix(new String[]{"9","3","-","2","/"}),3L,"task 029");
        eq(queueFinish(new int[]{2,1},0),3L,"task 030");
        eq(nextGreaterIndices(new int[]{3,3,5}),new int[]{2,2,-1},"task 031");
        eq(windowMaxima(new int[]{9,2,4},2),new int[]{9,4},"task 032");
        eq(shortestSigned(new int[]{1,-1,6},6),1,"task 033");
        eq(mergeClosed(new int[][]{{2,4},{4,7},{9,10}}),new int[][]{{2,7},{9,10}},"task 034");
        eq(peakConcurrent(new int[][]{{2,4},{4,7}}),1,"task 035");
        eq(coveredLength(new int[][]{{0,3},{2,5},{7,9}}),7L,"task 036");
        eq(mostCompatible(new int[][]{{0,5},{1,2},{2,4}}),2,"task 037");
        eq(Math.max(1,100),100,"task 038 compare two overlapping values");
        eq(canReach(new int[]{1,0,3}),false,"task 039");
        eq(maximumSum(new int[]{-6,-1,-4}),-1L,"task 040");
        eq(maximumProduct(new int[]{-2,3,-4}),BigInteger.valueOf(24),"task 041");
        eq(majority(new int[]{4,5,6}),OptionalInt.empty(),"task 042");
        eq(spiral(new int[][]{{2,4,6}}),List.of(2,4,6),"task 043");
        int[][] rectangle = {{1,2,3},{4,5,6}}, rotated = new int[3][2];
        for (int r = 0; r < 2; r++) for (int c = 0; c < 3; c++) rotated[c][1-r] = rectangle[r][c];
        eq(rotated,new int[][]{{4,1},{5,2},{6,3}},"task 044 rectangular allocation");
        eq(zeroRowsColumns(new int[][]{{1,0},{1,1}}),new int[][]{{0,0},{1,0}},"task 045");
    }
    static void run() {
        for (int length = 0; length <= 5; length++) enumerate(new int[length],0);
        strings(); intervalsAndUpdates(); matrices(); boundaries(); practiceArithmetic();
        System.out.println("REFERENCE workloads: arrays=" + arrayCases + ", string groups=" + stringCases + ", interval/update groups=" + intervalCases + ", matrices=" + matrixCases);
        System.out.println("REFERENCE assertions: " + checks);
        System.out.println("REFERENCE coverage: " + counts);
    }
}
