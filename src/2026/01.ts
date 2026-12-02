import Task, { TaskPartSolution } from "../utils/task.js";

const part1: TaskPartSolution = (input) => {
  const res = Object.entries(input.split("\n").reduce<Record<string, number>>((acc, line) => {
    acc[line] = (acc[line] || 0) + 1;
    return acc
  }, {})).sort((a, b) => b[1] - a[1]).slice(0, 3).reduce((acc, [key, value]) => acc * Number(key), 1);
  return res.toString();
};
const part2: TaskPartSolution = (input) => {
    const res = Object.entries(input.split("\n").reduce<Record<string, number>>((acc, line) => {
    acc[line] = (acc[line] || 0) + 1;
    return acc
  }, {})).sort((a, b) => a[1] - b[1]).slice(0, 3).reduce((acc, [key, value]) => acc * Number(key), 1);
  return res.toString();
};

const task = new Task(2026, 1, part1, part2, {
  part1: {
    input: `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`,
    result: "186276",
  },
  part2: {
    input: ``,
    result: "",
  },
});

export default task;
