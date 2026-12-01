function createIDAnswer(IDString) {

    const numbers = IDString.split(/\r?\n/);
    const resultDict = new Map();

    for (const line of numbers) {

        if (line.trim() === "") continue;

        const integer = Number(line);

        resultDict.set(
            integer,
            (resultDict.get(integer) ?? 0) + 1
        );
    }

    console.log([...resultDict.entries()]);

    const highestNumbers = [...resultDict.entries()]
        .sort((a, b) => b[1] - a[1])
        .slice(-3);

    console.log(highestNumbers);

    return highestNumbers.reduce(
        (product, entry) => product * entry[0],
        1
    );
}

const result = createIDAnswer(`

`)

console.log(result);