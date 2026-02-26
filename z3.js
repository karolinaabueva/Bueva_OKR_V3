function getScore(arr) {
    if (!arr || arr.length === 0) {
        return null;
    }

    let top = arr[0];

    for (let i = 1; i < arr.length; i++) {
        if (arr[i].score > top.score) {
            top = arr[i];
        }
    }

    return top.name;
}

const data = [
    { name: 'Анна', score: 85 },
    { name: 'Иван', score: 92 },
    { name: 'Мария', score: 88 }
];

console.log(getScore(data));