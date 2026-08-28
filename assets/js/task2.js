const arr1 = [1, 6, 9, 4, 9, 1, 5, 6];
const arr2 = [5, 10, 11];

const uniqueArr1 = [...new Set(arr1)];
const uniqueArr2 = [...new Set(arr1.concat(arr2))];
