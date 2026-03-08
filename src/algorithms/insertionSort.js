/**
 * Generator function that yields the steps of the Insertion Sort algorithm.
 * 
 * @param {number[]} initialArray 
 * @yields {Object} Step state containing:
 *   - array: current state of the array
 *   - i: current outer loop index
 *   - j: current inner loop index
 *   - keyIndex: index where the key element is currently located, or original position
 *   - keyVal: value of the key element
 *   - comparedIndices: array of indices currently being compared
 *   - shiftedIndices: array of indices that were shifted in this step
 *   - sortedUntil: index until which the array is sorted
 *   - message: descriptive text explaining the current action
 */
export function* insertionSortSteps(initialArray) {
    let arr = [...initialArray];
    let n = arr.length;

    yield {
        array: [...arr],
        i: 0,
        j: -1,
        keyIndex: -1,
        keyVal: null,
        comparedIndices: [],
        shiftedIndices: [],
        sortedUntil: 0,
        message: "Initial array state."
    };

    for (let i = 1; i < n; i++) {
        let key = arr[i];
        let j = i - 1;

        yield {
            array: [...arr],
            i,
            j,
            keyIndex: i,
            keyVal: key,
            comparedIndices: [],
            shiftedIndices: [],
            sortedUntil: i - 1,
            message: `Selecting key element ${key} at index ${i}...`
        };

        while (j >= 0) {
            yield {
                array: [...arr],
                i,
                j,
                keyIndex: j + 1,
                keyVal: key,
                comparedIndices: [j],
                shiftedIndices: [],
                sortedUntil: i,
                message: `Comparing key (${key}) with element at index ${j} (${arr[j]})...`
            };

            if (arr[j] > key) {
                arr[j + 1] = arr[j];

                yield {
                    array: [...arr],
                    i,
                    j,
                    keyIndex: j, // Key conceptually moves left
                    keyVal: key,
                    comparedIndices: [],
                    shiftedIndices: [j + 1],
                    sortedUntil: i,
                    message: `Element ${arr[j]} is larger than key (${key}), shifting it to the right.`
                };

                j = j - 1;
            } else {
                break;
            }
        }

        arr[j + 1] = key;

        yield {
            array: [...arr],
            i,
            j,
            keyIndex: j + 1,
            keyVal: key,
            comparedIndices: [],
            shiftedIndices: [],
            sortedUntil: i,
            message: `Inserting key (${key}) at correct position (index ${j + 1}).`
        };
    }

    yield {
        array: [...arr],
        i: n,
        j: -1,
        keyIndex: -1,
        keyVal: null,
        comparedIndices: [],
        shiftedIndices: [],
        sortedUntil: n - 1,
        message: "Array is fully sorted!"
    };
}
