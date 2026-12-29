function printZigZag(n) {
  let cols = 4 * n - 3;

  for (let i = 1; i <= n; i++) {
    let row = "";

    for (let j = 1; j <= cols; j++) {
      if (
        i + j === n + 1 ||
        j - i === n - 1 ||
        i + j === 3 * n - 1 ||
        j - i === 3 * n - 3
      ) {
        row += "*";
      } else {
        row += " ";
      }
    }

    console.log(row.trimEnd());
  }
}
printZigZag(5);
