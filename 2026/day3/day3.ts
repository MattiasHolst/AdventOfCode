// Run from anywhere: deno run --allow-read 2026/day1/day1.ts
// Add "test" to use the example input instead: deno run --allow-read 2026/day1/day1.ts test
const inputFile =
  Deno.args[0] === "test" ? "./day3Test.txt" : "./day3Input.txt";
const day3Input = await Deno.readTextFile(new URL(inputFile, import.meta.url));

const input = day3Input.trimEnd().split("");
const rows = day3Input.trimEnd().split("\n");

const part1 = () => {
  let amountOfSquares = 0;
  rows.forEach((row: string, rowIndex: number) => {
    row.split("").forEach((char: string, charIndex: number) => {
      if (char === "#") {
        // Check if there's more '#' on this row to count how many possible square formations can be made with this '#'
        for (
          let nextCharIndex = charIndex + 1;
          nextCharIndex < row.length;
          nextCharIndex++
        ) {
          if (row[nextCharIndex] === "#") {
            const distance = nextCharIndex - charIndex;
            if (
              rows[rowIndex + distance] &&
              rows[rowIndex + distance][charIndex] === "#" &&
              rows[rowIndex + distance][nextCharIndex] === "#"
            ) {
              amountOfSquares++;
            }
          }
        }
      }
    });
  });
  console.log("Amount of squares:", amountOfSquares);
};

const part2 = () => {};

console.log("Part 1:", part1());
console.log("Part 2:", part2());
