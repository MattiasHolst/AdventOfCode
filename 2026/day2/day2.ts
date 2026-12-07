// Run from anywhere: deno run --allow-read 2026/day1/day1.ts
// Add "test" to use the example input instead: deno run --allow-read 2026/day1/day1.ts test
const inputFile =
  Deno.args[0] === "test" ? "./day2Test.txt" : "./day2Input.txt";
const day1Input = await Deno.readTextFile(new URL(inputFile, import.meta.url));

const input = day1Input.trimEnd().split("");

const part1 = () => {
  const robotsColors = "roygbv".split("");
  let distance = 0;
  let lastIndex = 0;
  input.forEach((inputColor: string) => {
    const index = robotsColors.indexOf(inputColor);
    if (index - lastIndex === 0) {
      //Do exactly 1 lap
      distance += robotsColors.length;
      lastIndex = index;
    }
    if (index - lastIndex < 0) {
      // Do a lap of roygbv until we hit index
      distance += robotsColors.length - lastIndex + index;
      lastIndex = index;
    } else {
      // Just do normal substraction from lastIndex -> index
      distance += index - lastIndex;
      lastIndex = index;
    }
  });

  return distance;
};

const part2 = () => {
  const arrayObject: { char: string; weight: number }[] = [];
  const robotsColors = "roygbv".split("");
  input.forEach((inputColor: string) => {
    switch (inputColor) {
      case "r":
        arrayObject.push({ char: "r", weight: 6 });
        break;
      case "o":
        arrayObject.push({ char: "o", weight: 1 });
        break;
      case "y":
        arrayObject.push({ char: "y", weight: 2 });
        break;
      case "g":
        arrayObject.push({ char: "g", weight: 3 });
        break;
      case "b":
        arrayObject.push({ char: "b", weight: 4 });
        break;
      case "v":
        arrayObject.push({ char: "v", weight: 5 });
        break;

      default:
        break;
    }
  });
  arrayObject.sort((a, b) => b.weight - a.weight);
  let distance = 0;
  let lastIndex = 0;
  arrayObject.forEach(
    ({ char: inputColor }: { char: string; weight: number }) => {
      const index = robotsColors.indexOf(inputColor);
      if (index - lastIndex === 0) {
        //Do exactly 1 lap
        distance += robotsColors.length;
        lastIndex = index;
      }
      if (index - lastIndex < 0) {
        // Do a lap of roygbv until we hit index
        distance += robotsColors.length - lastIndex + index;
        lastIndex = index;
      } else {
        // Just do normal substraction from lastIndex -> index
        distance += index - lastIndex;
        lastIndex = index;
      }
    },
  );
  console.log(distance);
  // return arrayObject.reduce((acc, obj) => acc + obj.weight, 0);
};

console.log("Part 1:", part1());
console.log("Part 2:", part2());
