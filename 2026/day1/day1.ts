// Run from anywhere: deno run --allow-read 2026/day1/day1.ts
// Add "test" to use the example input instead: deno run --allow-read 2026/day1/day1.ts test
const inputFile =
  Deno.args[0] === "test" ? "./day1Test.txt" : "./day1Input.txt";
const day1Input = await Deno.readTextFile(new URL(inputFile, import.meta.url));

const rows = day1Input.trimEnd().split("\n");

const part1 = () => {
  const arrayObject: { ID: number; counter: number }[] = [];
  rows.forEach((row: string) => {
    if (arrayObject.find((obj) => obj.ID === parseInt(row))) {
      arrayObject.find((obj) => obj.ID === parseInt(row))!.counter++;
    } else {
      arrayObject.push({ ID: parseInt(row), counter: 1 });
    }
  });
  const sortedList = arrayObject.sort((a, b) => b.counter - a.counter);
  const result = sortedList[0].ID * sortedList[1].ID * sortedList[2].ID;
  return result;
};

const part2 = () => {
  const arrayObject: { ID: number; counter: number }[] = [];
  rows.forEach((row) => {
    if (arrayObject.find((obj) => obj.ID === parseInt(row))) {
      arrayObject.find((obj) => obj.ID === parseInt(row))!.counter++;
    } else {
      arrayObject.push({ ID: parseInt(row), counter: 1 });
    }
  });
  const sortedList = arrayObject.sort((a, b) => a.counter - b.counter);
  const result = sortedList[0].ID * sortedList[1].ID * sortedList[2].ID;
  return result;
};

console.log("Part 1:", part1());
console.log("Part 2:", part2());
