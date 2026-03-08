<<<<<<< HEAD
# algo-visual
=======
# Insertion Sort Visualizer

This is a modern, responsive web application built with React and Vite that visualizes the **Insertion Sort** algorithm in real-time. It allows users to see step-by-step how the algorithm sorts an array of items.

## 🧠 Concept of Insertion Sort

Insertion sort is a simple and intuitive sorting algorithm that builds the final sorted array (or list) one item at a time by comparisons. It is much like sorting a hand of playing cards:

1. **Start with the second element**: We assume the first element is already "sorted" (a single element is obviously sorted).
2. **Compare and Shift**: We take the next element and compare it to the elements in the sorted portion (to its left), moving from right to left.
3. **Insert**: If the current element is smaller than the compared element, we shift the compared element one position to the right to make space. We continue shifting until we find the correct spot for our current element, and then insert it.
4. **Repeat**: We repeat this process for every element in the array until the whole list is completely sorted.

### Algorithm Characteristics:
- **Time Complexity**: 
  - **Best Case**: $O(n)$ (When the array is already sorted, it only makes one comparison per element).
  - **Average & Worst Case**: $O(n^2)$ (When the array is sorted in reverse order).
- **Space Complexity**: $O(1)$ (It is an *in-place* sorting algorithm; it requires no extra memory space).
- **Stable**: Yes (It maintains the relative order of elements with equal values).
- **Adaptive**: Yes (It becomes faster when the array is already partially sorted).

---

## 🚀 How to Run the Application

To run this application locally on your machine, follow these steps:

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (which comes with `npm`) installed on your system.

### 1. Open the Project Directory
Open a terminal (or command prompt) and navigate to the project folder:

```bash
cd isvm
```

### 2. Install Dependencies
Run the following command to install all the required Node.js packages:

```bash
npm install
```

### 3. Start the Development Server
Once the installation is complete, start the Vite development server by running:

```bash
npm run dev
```

### 4. View in Browser
After running the command, the terminal will display a local server address (usually `http://localhost:5173/`). Right-click or `Ctrl+Click` the link, or copy and paste it into your web browser to view and interact with the visualizer!

## 🛠️ Technology Stack
- **React.js** for building the component-based UI
- **Vite** for blazing fast build tooling and hot module replacement
- **CSS / Tailwind CSS** for modern and premium styling
>>>>>>> master
