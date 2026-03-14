let n = 4;
let size = 2 * n - 1;
for (let i = 0; i < size; i++) {
    let line = "";
    for (let j = 0; j < size; j++) {
        let layer = Math.min(i, j, size - 1 - i, size - 1 - j);
        let value = n - layer;
        if (j === 0) {
            line += value;
        } else {
            line += " " + value;
        }
    }
    console.log(line);
}