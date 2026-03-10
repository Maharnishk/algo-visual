export function* bubbleSortSteps(initialArray) {
    let arr = [...initialArray];
    let n = arr.length;
    let sortedIndices = [];

    yield {
        array: [...arr],
        comparedIndices: [],
        shiftedIndices: [],
        sortedIndices: [...sortedIndices],
        message: "Initial array state."
    };

    for (let i = 0; i < n - 1; i++) {
        let swapped = false;

        for (let j = 0; j < n - i - 1; j++) {
            yield {
                array: [...arr],
                comparedIndices: [j, j + 1],
                shiftedIndices: [],
                sortedIndices: [...sortedIndices],
                message: `Comparing ${arr[j]} and ${arr[j + 1]}...`
            };

            if (arr[j] > arr[j + 1]) {
                // Swap
                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
                swapped = true;

                yield {
                    array: [...arr],
                    comparedIndices: [],
                    shiftedIndices: [j, j + 1], // Highlights the swap
                    sortedIndices: [...sortedIndices],
                    message: `Swapped ${arr[j + 1]} and ${arr[j]} since ${arr[j + 1]} > ${arr[j]}.`
                };
            }
        }

        // Element at n - i - 1 is now sorted
        sortedIndices.push(n - i - 1);

        yield {
            array: [...arr],
            comparedIndices: [],
            shiftedIndices: [],
            sortedIndices: [...sortedIndices],
            message: `Element ${arr[n - i - 1]} is proudly in its sorted position.`
        };

        if (!swapped) {
            // If no inner loop swaps happen, it's fully sorted
            // Add all remaining indices to sortedIndices
            for (let k = 0; k < n - i - 1; k++) {
                sortedIndices.push(k);
            }
            break;
        }
    }

    if (!sortedIndices.includes(0)) {
        sortedIndices.push(0);
    }

    yield {
        array: [...arr],
        comparedIndices: [],
        shiftedIndices: [],
        sortedIndices: [...sortedIndices],
        message: "Bubble Sort complete!"
    };
}
