// map
let arr = [3, 1, 2];
const mapRes = arr.map((ele) => {
  console.log(ele * 2);
});

console.log(mapRes);

// filter
const filter = arr.filter((ele) => {
  if (ele % 2 == 0) {
    console.log(ele);
  }
});

// foreach
const forEachRes = arr.forEach((ele) => {
  console.log(ele * 2);
});

// sort
const sortRes = arr.sort((a, b) => {
  return a - b;
});
console.log(sortRes);
