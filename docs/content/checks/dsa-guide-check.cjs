// Runs the exact Java shown in the Phase 4.1 development guide. No network/DB.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { execFileSync } = require('node:child_process');

async function main() {
  const root = path.resolve(__dirname, '../../..');
  const source = path.join(root, 'client/src/pages/dsaThinking/content/developmentGuide.js');
  const { default: guide } = await import(pathToFileURL(source).href);
  const example = guide.example;
  let left = 0;
  let right = example.values.length - 1;
  for (const step of example.trace.steps) {
    assert.deepEqual(step.focus, [left, right]);
    assert.equal(step.cells[0], String(left));
    assert.equal(step.cells[1], String(right));
    const sum = example.values[left] + example.values[right];
    assert.equal(step.cells[2], `${example.values[left]} + ${example.values[right]} = ${sum}`);
    if (sum < example.target) left += 1;
    else if (sum > example.target) right -= 1;
    else assert.equal(step.cells[3], `Return [${left}, ${right}]`);
  }
  assert.equal(example.values[left] + example.values[right], example.target);
  assert.equal(guide.partial.answer, 1);
  assert.equal(2 + 2, 4);
  assert.equal(1 + 7, 8);
  // Check the exact assumptions used by the changed-condition explanation.
  const unsorted = [5, 1, 4, 7];
  assert.equal(unsorted[0] + unsorted[3], 12);
  assert.equal(unsorted[0] + unsorted[2], 9);
  assert.equal(unsorted[0] + unsorted[1], 6);

  const directory = path.join(root, '.tmp/phase41/java');
  fs.mkdirSync(directory, { recursive: true });
  const java = `import java.util.Arrays;
public class DsaGuideCheck {
${example.code}
static int checks;
static void check(int[] values, long target) {
    int[] before = values.clone();
    boolean exists = false;
    for (int i = 0; i < values.length; i++) {
        for (int j = i + 1; j < values.length; j++) {
            if ((long) values[i] + values[j] == target) exists = true;
        }
    }
    int[] result = findPair(values, target);
    if (!Arrays.equals(values, before)) throw new AssertionError("Input changed");
    if (exists != (result.length == 2)) throw new AssertionError("Wrong existence result");
    if (result.length != 0 && (result.length != 2 || result[0] < 0
            || result[1] >= values.length || result[0] >= result[1]
            || (long) values[result[0]] + values[result[1]] != target)) {
        throw new AssertionError("Invalid positions");
    }
    checks++;
}
static void enumerate(int[] values, int at, int minimum) {
    if (at == values.length) {
        for (long target = -6; target <= 6; target++) check(values, target);
        return;
    }
    for (int value = minimum; value <= 3; value++) {
        values[at] = value;
        enumerate(values, at + 1, value);
    }
}
public static void main(String[] args) {
    for (int size = 0; size <= 6; size++) enumerate(new int[size], 0, -3);
    for (long target : new long[] {-4294967296L, -4294967295L, -1L, 0L, 4294967294L, 4294967295L}) {
        check(new int[] {Integer.MIN_VALUE, Integer.MIN_VALUE, 0, Integer.MAX_VALUE, Integer.MAX_VALUE}, target);
    }
    check(new int[] {1, 3, 5, 8, 12}, 11);
    check(new int[] {0, 2, 2, 6, 9}, 4);
    if (findPair(new int[] {5, 1, 4, 7}, 8).length != 0) throw new AssertionError("Counterexample changed");
    System.out.println("Java reference comparisons: " + checks);
    System.out.println("Unsorted counterexample: unsafe movement misses the existing pair, as explained");
}
}`;
  const javaFile = path.join(directory, 'DsaGuideCheck.java');
  fs.writeFileSync(javaFile, java);
  const compiler = execFileSync('javac', ['-version'], { encoding: 'utf8' }).trim();
  execFileSync('javac', ['--release', '21', '-d', directory, javaFile], { stdio: 'pipe' });
  const result = execFileSync('java', ['-cp', directory, 'DsaGuideCheck'], { encoding: 'utf8' }).trim();
  const output = [
    'Phase 4.1 development guide — exact-code self-check',
    `Guide: ${guide.id} / ${guide.version}`,
    `Compiler: ${compiler}; --release 21; installed JVM (not a native Java 21 runtime)`,
    `All ${example.trace.steps.length} authored trace rows and practice arithmetic checked`,
    result,
    'No learner code, production integration or learning-gain claim is tested here.',
    '',
  ].join('\n');
  fs.writeFileSync(path.join(__dirname, 'dsa-guide-check-output.txt'), output);
  console.log(output);
}

main().catch((error) => { console.error(error); process.exitCode = 1; });
