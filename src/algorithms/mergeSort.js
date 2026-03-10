export function* mergeSortSteps(initialArray) {
    let arr = [...initialArray];
    let n = arr.length;
    // We will visualize merge sort similarly by yielding the entire array 
    // and highlighting the sub-arrays being merged.

    yield {
        array: [...arr],
        comparedIndices: [],
        shiftedIndices: [],
        sortedIndices: [],
        message: "Initial array state."
    };

    // Iterative merge sort is easier to yield from in JS without deep recursive delegation complexities
    // Alternatively, we use recursive merge sort with yielding, we just need to yield* through the calls.
    yield* mergeSortRecursiveYield(arr, 0, n - 1);

    // Final state - push all indices to sorted
    let sortedIndices = [];
    for (let i = 0; i < n; i++) sortedIndices.push(i);

    yield {
        array: [...arr],
        comparedIndices: [],
        shiftedIndices: [],
        sortedIndices: sortedIndices,
        message: "Merge Sort complete!"
    };
}

function* mergeSortRecursiveYield(arr, left, right) {
    if (left >= right) {
        return;
    }

    let mid = Math.floor(left + (right - left) / 2);

    yield {
        array: [...arr],
        comparedIndices: [],
        shiftedIndices: [],
        sortedIndices: [], // We highlight ranges with comparedIndices during divide!
        message: `Dividing array from index ${left} to ${right}...`
    };

    yield* mergeSortRecursiveYield(arr, left, mid);
    yield* mergeSortRecursiveYield(arr, mid + 1, right);

    yield* merge(arr, left, mid, right);
}

function* merge(arr, left, mid, right) {
    let n1 = mid - left + 1;
    let n2 = right - mid;

    let L = new Array(n1);
    let R = new Array(n2);

    for (let i = 0; i < n1; i++) {
        L[i] = arr[left + i];
    }
    for (let j = 0; j < n2; j++) {
        R[j] = arr[mid + 1 + j];
    }

    let i = 0;
    let j = 0;
    let k = left;

    while (i < n1 && j < n2) {
        // Highlighting elements being compared
        yield {
            array: [...arr],
            comparedIndices: [left + i, mid + 1 + j],
            shiftedIndices: [],
            sortedIndices: [],
            message: `Comparing L[${i}] (${L[i]}) and R[${j}] (${R[j]}).`
        };

        if (L[i] <= R[j]) {
            arr[k] = L[i];

            yield {
                array: [...arr],
                comparedIndices: [],
                shiftedIndices: [k], // highlight the replacement
                sortedIndices: [],
                message: `Placing ${L[i]} at index ${k}.`
            };

            i++;
        } else {
            arr[k] = R[j];

            yield {
                array: [...arr],
                comparedIndices: [],
                shiftedIndices: [k],
                sortedIndices: [],
                message: `Placing ${R[j]} at index ${k}.`
            };
            j++;
        }
        k++;
    }

    while (i < n1) {
        arr[k] = L[i];
        yield {
            array: [...arr],
            comparedIndices: [],
            shiftedIndices: [k],
            sortedIndices: [],
            message: `Placing remaining element ${L[i]} at index ${k}.`
        };
        i++;
        k++;
    }

    while (j < n2) {
        arr[k] = R[j];
        yield {
            array: [...arr],
            comparedIndices: [],
            shiftedIndices: [k],
            sortedIndices: [],
            message: `Placing remaining element ${R[j]} at index ${k}.`
        };
        j++;
        k++;
    }
}
