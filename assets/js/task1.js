function replaceNums(text, nums = new Map()) {
  return text
    .split(" ")
    .map((elem) => {
      if (!Number.isNaN(Number(elem)) && nums.has(Number(elem))) {
        return nums.get(Number(elem));
      }
      return elem;
    })
    .join(" ");
}

let text =
  "This year I will enter the 1 grade. I have two brothers. I am the 3 child of my parents.";

let arr = [
  [1, "first"],
  [2, "second"],
  [3, "third"],
];
const nums = new Map(arr);

console.log(text);

text = replaceNums(text, nums);

console.log(text);
