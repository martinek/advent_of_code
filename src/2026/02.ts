import Task, { TaskPartSolution } from "../utils/task.js";

const PATTERN = 'roygbv'
const DISTANCES = PATTERN.split('').reduce<Record<string, Record<string, number>>>((acc, letter) => {
  const lDist: Record<string, number> = {}
  PATTERN.split('').forEach((letter2) => {
    if (letter === letter2) {
      lDist[letter2] = PATTERN.length;
    }
    else {
      const a = PATTERN.indexOf(letter);
      const b = PATTERN.indexOf(letter2);
      if (a < b) {
        lDist[letter2] = b - a;
      } else {
        lDist[letter2] = PATTERN.length - (a - b);
      }
    }
  });
  acc[letter] = lDist;
  return acc;
}, {})

const part1: TaskPartSolution = (input) => {
  let current = 'r';
  let total = 0;
  input.split('').forEach((letter) => {
    total += DISTANCES[current][letter];
    current = letter;
  })

  return total;
};

const part2: TaskPartSolution = (input) => {
  // figure out numbers of letters in the input
  const letters = input.split('').reduce<Record<string, number>>((acc, letter) => {
    acc[letter] = (acc[letter] || 0) + 1;
    return acc;
  }, {});
  // console.log('letters', letters);

  let current = 'r';
  let total = 0;
  let entries = Object.entries(letters);
  // console.log(entries);

  while (entries.length > 0) {
    let entry = entries.find(([l, c]) => l === current);

    if (entry == null) {
      // we have multiple letters with the same count, we need to sort them by distance from current
      // entries.forEach(([l, c]) => {
      //   console.log('distance', current, l, DISTANCES[current][l])
      // })
      entries.sort((a, b) => DISTANCES[current][b[0]] - DISTANCES[current][a[0]]);
      entry = entries[0];
      // console.log('entry', entry);
    }
    entries = entries.filter((e) => e !== entry);

    // console.log(entry)
    const [letter, count] = entry;

    // move to the new letter
    total += DISTANCES[current][letter];
    current = letter;
    // console.log(current)
    // repeat that letter count times
    total += DISTANCES[current][letter] * (count - 1);
  }

  return total;
};

const task = new Task(2026, 2, part1, part2, {
  part1: {
    input: `obbvb`,
    result: "16",
  },
  part2: {
    input: `groovyyoyo`,
    result: "55",
  },
});

// 3477 - low
// 5957 - low

export default task;
