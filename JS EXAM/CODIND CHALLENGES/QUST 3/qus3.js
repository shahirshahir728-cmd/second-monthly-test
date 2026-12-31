function findCommon(a, b) {
  let common = [];

  for (let i = 0; i < a.length; i++) {
    if (b.includes(a[i]) && !common.includes(a[i])) {
      common.push(a[i]);
    }
  }

  return common;
}

const a = [1, 2, 3, 4, 5];
const b = [3, 4, 5, 6, 7];
console.log(findCommon(a, b));