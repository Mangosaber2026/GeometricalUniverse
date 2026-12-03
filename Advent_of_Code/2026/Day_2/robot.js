function RobotRun(instructions) {
    const Instructions = instructions.split("");
    let currentPosition = "r";

    let totalSteps = 0;

    for (const instruction of Instructions) {

        if (instruction === "r") {
            let InstructionsDict = {
                "r": 6,
                "o": 5,
                "y": 4,
                "g": 3,
                "b": 2,
                "v": 1,
            };

            totalSteps += InstructionsDict[currentPosition];
            currentPosition = instruction;
        }

        if (instruction === "o") {
            let InstructionsDict = {
                "r": 1,
                "o": 6,
                "y": 5,
                "g": 4,
                "b": 3,
                "v": 2,
            };

            totalSteps += InstructionsDict[currentPosition];
            currentPosition = instruction;
        }

        if (instruction === "y") {
            let InstructionsDict = {
                "r": 2,
                "o": 1,
                "y": 6,
                "g": 5,
                "b": 4,
                "v": 3,
            };

            totalSteps += InstructionsDict[currentPosition];
            currentPosition = instruction;
        }

        if (instruction === "g") {
            let InstructionsDict = {
                "r": 3,
                "o": 2,
                "y": 1,
                "g": 6,
                "b": 5,
                "v": 4,
            };

            totalSteps += InstructionsDict[currentPosition];
            currentPosition = instruction;
        }

        if (instruction === "b") {
            let InstructionsDict = {
                "r": 4,
                "o": 3,
                "y": 2,
                "g": 1,
                "b": 6,
                "v": 5,
            };

            totalSteps += InstructionsDict[currentPosition];
            currentPosition = instruction;
        }

        if (instruction === "v") {
            let InstructionsDict = {
                "r": 5,
                "o": 4,
                "y": 3,
                "g": 2,
                "b": 1,
                "v": 6,
            };

            totalSteps += InstructionsDict[currentPosition];
            currentPosition = instruction;
        }
    }
    
    return totalSteps;
}

result = RobotRun("rrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbgggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooo");
console.log(result);