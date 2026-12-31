async function sumAsync(a, b) {
  return a + b;
}

sumAsync(10, 20).then((sum) => {
  console.log(sum);
});