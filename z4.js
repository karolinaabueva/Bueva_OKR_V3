const num = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const result = {};

for (let i = 0; i < num.length; i++) {
    const rem = num[i] % 3;

    if (!result[rem]) {
        result[rem] = [];
    }

    result[rem].push(num[i]);
}
console.log(result);