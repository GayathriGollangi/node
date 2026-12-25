// spread operator
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const arr3 = [...arr1, ...arr2];
console.log(arr3);

//rest operator
function print(...arr) {
  console.log(arr);
}
print(1, 2, 3, 4);
