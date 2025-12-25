function cloneArray(arr) {
  return arr.slice();
}

function pushStep(steps, arr, meta) {
  steps.push({
    array: cloneArray(arr),
    active: meta?.active ?? [],
    swapped: meta?.swapped ?? false,
    note: meta?.note ?? '',
  });
}

export function generateRandomArray(size = 20, min = 5, max = 90) {
  const out = [];
  for (let i = 0; i < size; i++) {
    out.push(Math.floor(Math.random() * (max - min + 1)) + min);
  }
  return out;
}

export function bubbleSortSteps(input) {
  const arr = cloneArray(input);
  const steps = [];
  pushStep(steps, arr, { note: 'Start' });

  const n = arr.length;
  for (let i = 0; i < n; i++) {
    let swappedInPass = false;
    for (let j = 0; j < n - i - 1; j++) {
      pushStep(steps, arr, { active: [j, j + 1], note: 'Compare' });
      if (arr[j] > arr[j + 1]) {
        const tmp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = tmp;
        swappedInPass = true;
        pushStep(steps, arr, { active: [j, j + 1], swapped: true, note: 'Swap' });
      }
    }
    if (!swappedInPass) {
      pushStep(steps, arr, { note: 'Already sorted; stop early' });
      break;
    }
  }

  pushStep(steps, arr, { note: 'Done' });
  return steps;
}

export function selectionSortSteps(input) {
  const arr = cloneArray(input);
  const steps = [];
  pushStep(steps, arr, { note: 'Start' });

  const n = arr.length;
  for (let i = 0; i < n; i++) {
    let minIdx = i;
    pushStep(steps, arr, { active: [i], note: 'Select position' });

    for (let j = i + 1; j < n; j++) {
      pushStep(steps, arr, { active: [minIdx, j], note: 'Find min' });
      if (arr[j] < arr[minIdx]) {
        minIdx = j;
        pushStep(steps, arr, { active: [minIdx], note: 'New min' });
      }
    }

    if (minIdx !== i) {
      const tmp = arr[i];
      arr[i] = arr[minIdx];
      arr[minIdx] = tmp;
      pushStep(steps, arr, { active: [i, minIdx], swapped: true, note: 'Swap into place' });
    }
  }

  pushStep(steps, arr, { note: 'Done' });
  return steps;
}

export function insertionSortSteps(input) {
  const arr = cloneArray(input);
  const steps = [];
  pushStep(steps, arr, { note: 'Start' });

  for (let i = 1; i < arr.length; i++) {
    const key = arr[i];
    let j = i - 1;
    pushStep(steps, arr, { active: [i], note: 'Pick key' });

    while (j >= 0 && arr[j] > key) {
      pushStep(steps, arr, { active: [j, j + 1], note: 'Shift right' });
      arr[j + 1] = arr[j];
      j--;
      pushStep(steps, arr, { active: [j + 1], swapped: true, note: 'After shift' });
    }

    arr[j + 1] = key;
    pushStep(steps, arr, { active: [j + 1], note: 'Insert key' });
  }

  pushStep(steps, arr, { note: 'Done' });
  return steps;
}

export function mergeSortSteps(input) {
  const arr = cloneArray(input);
  const steps = [];
  pushStep(steps, arr, { note: 'Start' });

  function merge(l, m, r) {
    const left = arr.slice(l, m + 1);
    const right = arr.slice(m + 1, r + 1);

    let i = 0;
    let j = 0;
    let k = l;

    while (i < left.length && j < right.length) {
      pushStep(steps, arr, { active: [k], note: 'Merge compare' });
      if (left[i] <= right[j]) {
        arr[k] = left[i];
        i++;
      } else {
        arr[k] = right[j];
        j++;
      }
      pushStep(steps, arr, { active: [k], swapped: true, note: 'Write' });
      k++;
    }

    while (i < left.length) {
      arr[k] = left[i];
      pushStep(steps, arr, { active: [k], swapped: true, note: 'Write left remainder' });
      i++;
      k++;
    }

    while (j < right.length) {
      arr[k] = right[j];
      pushStep(steps, arr, { active: [k], swapped: true, note: 'Write right remainder' });
      j++;
      k++;
    }
  }

  function sort(l, r) {
    if (l >= r) return;
    const m = Math.floor((l + r) / 2);
    sort(l, m);
    sort(m + 1, r);
    merge(l, m, r);
  }

  sort(0, arr.length - 1);
  pushStep(steps, arr, { note: 'Done' });
  return steps;
}

export function quickSortSteps(input) {
  const arr = cloneArray(input);
  const steps = [];
  pushStep(steps, arr, { note: 'Start' });

  function partition(low, high) {
    const pivot = arr[high];
    let i = low - 1;
    pushStep(steps, arr, { active: [high], note: 'Choose pivot' });

    for (let j = low; j < high; j++) {
      pushStep(steps, arr, { active: [j, high], note: 'Compare to pivot' });
      if (arr[j] <= pivot) {
        i++;
        const tmp = arr[i];
        arr[i] = arr[j];
        arr[j] = tmp;
        pushStep(steps, arr, { active: [i, j], swapped: true, note: 'Swap' });
      }
    }

    const tmp = arr[i + 1];
    arr[i + 1] = arr[high];
    arr[high] = tmp;
    pushStep(steps, arr, { active: [i + 1, high], swapped: true, note: 'Place pivot' });

    return i + 1;
  }

  function sort(low, high) {
    if (low >= high) return;
    const pi = partition(low, high);
    sort(low, pi - 1);
    sort(pi + 1, high);
  }

  sort(0, arr.length - 1);
  pushStep(steps, arr, { note: 'Done' });
  return steps;
}

export const sortingAlgorithms = [
  {
    id: 'bubble',
    title: 'Bubble Sort',
    subtitle: 'Swap adjacent out-of-order items',
    getSteps: bubbleSortSteps,
  },
  {
    id: 'selection',
    title: 'Selection Sort',
    subtitle: 'Select the minimum each pass',
    getSteps: selectionSortSteps,
  },
  {
    id: 'insertion',
    title: 'Insertion Sort',
    subtitle: 'Insert each item into sorted part',
    getSteps: insertionSortSteps,
  },
  {
    id: 'merge',
    title: 'Merge Sort',
    subtitle: 'Divide, sort, then merge',
    getSteps: mergeSortSteps,
  },
  {
    id: 'quick',
    title: 'Quick Sort',
    subtitle: 'Partition around a pivot',
    getSteps: quickSortSteps,
  },
];
