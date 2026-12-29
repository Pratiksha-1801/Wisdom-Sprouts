function printNumberPyramid(n) {
  for (let i = 1; i <= n; i++) {
    let row = "";

    for (let s = 1; s <= n - i; s++) {
      row += " ";
    }

    for (let j = 1; j <= i; j++) {
      row += i + " ";
    }

    console.log(row.trimEnd());
  }
}

printNumberPyramid(4);
