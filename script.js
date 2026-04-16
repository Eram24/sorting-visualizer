let arr = [];
let delay = 200;

function setColor(index, color) {
  let bars = document.getElementsByClassName("bar");
  if (bars[index]) {
    bars[index].style.background = color;
  }
}
function resetColor(index) {
  let bars = document.getElementsByClassName("bar");
  bars[index].style.background =
    "linear-gradient(to top, #00f5a0, #00d9f5)";
}

//  Scaling
function getScaleFactor() {
  let maxVal = Math.max(...arr);
  return maxVal === 0 ? 1 : 300 / maxVal;
}

//  Generate random array
function generateArray() {
  arr = [];
  const container = document.getElementById("array");
  container.innerHTML = "";

  let size = document.getElementById("size")?.value || 40;

  for (let i = 0; i < size; i++) {
    let value = Math.floor(Math.random() * 300) + 10;
    arr.push(value);
  }

  let scaleFactor = getScaleFactor();

  for (let value of arr) {
    const bar = document.createElement("div");
    bar.classList.add("bar");
    bar.style.height = value * scaleFactor + "px";
    container.appendChild(bar);
  }
}

// Custom input
function generateFromInput() {
  arr = [];
  const container = document.getElementById("array");
  container.innerHTML = "";

  let input = document.getElementById("elements").value;

  if (!input) {
    alert("Please enter elements!");
    return;
  }

  let values = input.split(/[\s,]+/).map(Number);

  for (let value of values) {
    if (!isNaN(value)) arr.push(value);
  }

  if (arr.length === 0) {
    alert("Invalid input!");
    return;
  }

  let scaleFactor = getScaleFactor();

  for (let value of arr) {
    const bar = document.createElement("div");
    bar.classList.add("bar");
    bar.style.height = value * scaleFactor + "px";
    container.appendChild(bar);
  }
}

// Delay
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, 2000-ms));
}

// Swap
async function swap(i, j) {
  let bars = document.getElementsByClassName("bar");

  setColor(i, "#fde68a");
  setColor(j, "#fde68a");

  let temp = arr[i];
  arr[i] = arr[j];
  arr[j] = temp;

  let scaleFactor = getScaleFactor();

  bars[i].style.height = arr[i] * scaleFactor + "px";
  bars[j].style.height = arr[j] * scaleFactor + "px";

  await sleep(delay);

  resetColor(i);
  resetColor(j);
}

// Bubble Sort
async function bubbleSort() {
  let n = arr.length;

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      setColor(j, "#f87171");
      setColor(j + 1, "#fde68a");

      await sleep(delay);

      if (arr[j] > arr[j + 1]) {
        await swap(j, j + 1);
      }

      resetColor(j);
      resetColor(j + 1);
    }
  }
}

//  Insertion Sort
async function insertionSort() {
  let bars = document.getElementsByClassName("bar");

  for (let i = 1; i < arr.length; i++) {
    let key = arr[i];
    let j = i - 1;

    setColor(i, "#fde68a");

    while (j >= 0 && arr[j] > key) {
      setColor(j, "#f87171");
      await sleep(delay);

      arr[j + 1] = arr[j];

      let scaleFactor = getScaleFactor();
      bars[j + 1].style.height = arr[j] * scaleFactor + "px";

      resetColor(j);
      j--;
    }

    arr[j + 1] = key;

    let scaleFactor = getScaleFactor();
    bars[j + 1].style.height = key * scaleFactor + "px";
    resetColor(i);
  }
}

// Selection Sort
async function selectionSort() {
  let n = arr.length;

  for (let i = 0; i < n; i++) {
    let minIdx = i;

    setColor(i, "#fde68a");

    for (let j = i + 1; j < n; j++) {
      setColor(j, "#f87171");
      await sleep(delay);

      if (arr[j] < arr[minIdx]) {
        minIdx = j;
      }

      resetColor(j);
    }

    await swap(i, minIdx);
    resetColor(i);
  }
}

// Merge Sort

async function merge(l, m, r) {
  let bars = document.getElementsByClassName("bar");

  let left = arr.slice(l, m + 1);
  let right = arr.slice(m + 1, r + 1);

  let i = 0, j = 0, k = l;

  while (i < left.length && j < right.length) {
    setColor(k, "#fde68a"); 
    await sleep(delay);

    if (left[i] <= right[j]) {
      arr[k] = left[i++];
    } else {
      arr[k] = right[j++];
    }

    let scaleFactor = getScaleFactor();
    bars[k].style.height = arr[k] * scaleFactor + "px";

    resetColor(k); 
    k++;
  }

  while (i < left.length) {
    setColor(k, "#fde68a");
    await sleep(delay);

    arr[k] = left[i++];

    let scaleFactor = getScaleFactor();
    bars[k].style.height = arr[k] * scaleFactor + "px";

    resetColor(k);
    k++;
  }

  while (j < right.length) {
    setColor(k, "#fde68a");
    await sleep(delay);

    arr[k] = right[j++];

    let scaleFactor = getScaleFactor();
    bars[k].style.height = arr[k] * scaleFactor + "px";

    resetColor(k);
    k++;
  }
}

async function mergeSort(l = 0, r = arr.length - 1) {
  if (l >= r) return;

  let m = Math.floor((l + r) / 2);

  await mergeSort(l, m);
  await mergeSort(m + 1, r);
  await merge(l, m, r);
}

//  Quick Sort
async function quickSort(l = 0, r = arr.length - 1) {
  if (l < r) {
    let pi = await partition(l, r);

    await quickSort(l, pi - 1);
    await quickSort(pi + 1, r);
  }
}

async function partition(l, r) {
  let pivot = arr[r];
  setColor(r, "#fde68a"); // pivot

  let i = l - 1;

  for (let j = l; j < r; j++) {
    setColor(j, "#f87171"); // comparing
    await sleep(delay);

    if (arr[j] < pivot) {
      i++;

      setColor(i, "#60a5fa"); // smaller
      await swap(i, j);

      resetColor(i);
    }

    resetColor(j);
  }

  await swap(i + 1, r);

  
  resetColor(r);
  resetColor(i + 1);

  return i + 1;
}

//  Start sorting
async function startSort() {
  delay = parseInt(document.getElementById("speed").value);

  let algo = document.getElementById("algorithm").value;

  switch (algo) {
    case "bubble": await bubbleSort(); break;
    case "insertion": await insertionSort(); break;
    case "selection": await selectionSort(); break;
    case "merge": await mergeSort(); break;
    case "quick": await quickSort(); break;

  }
   let bars = document.getElementsByClassName("bar");
    for (let i = 0; i < bars.length; i++) {
    resetColor(i);
    }
}

generateArray();