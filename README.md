# AVL Tree Visualizer

An interactive **AVL Tree visualization tool** that helps users understand how self-balancing binary search trees maintain balance during insertions, deletions, and searches.

This project visually demonstrates AVL rotations and balance factor adjustments through real-time animations and step-by-step explanations.

---

## 🚀 Features

* **Interactive AVL Tree Operations**

  * Insert nodes
  * Delete nodes
  * Search nodes

* **Real-Time Visualization**

  * Dynamic node positioning
  * AVL tree rotations (LL, RR, LR, RL)

* **Step-by-Step Algorithm Explanation**

  * Each operation is broken down into sequential steps
  * Helps users understand the logic behind balancing

* **Balance Factor Indicators**

  * Displays balance factor for every node
  * Color-coded node states (balanced / unbalanced)

* **Animation Speed Control**

  * Adjustable visualization speed for better learning

---

## 🧠 What is an AVL Tree?

An **AVL Tree** is a self-balancing Binary Search Tree where the difference between the heights of the left and right subtrees (called the **balance factor**) of any node is at most **±1**.

If the balance factor becomes invalid, the tree automatically performs rotations to restore balance.

Supported rotations:

* **LL Rotation** – Right rotation
* **RR Rotation** – Left rotation
* **LR Rotation** – Left rotation followed by right rotation
* **RL Rotation** – Right rotation followed by left rotation

---

## 🛠 Tech Stack

* **React** – UI framework
* **Vite** – Fast development build tool
* **Tailwind CSS** – Styling
* **Framer Motion** – Animation system
* **JavaScript** – AVL tree logic and visualization engine

---

## 📂 Project Structure

```
src
 ├ components
 │  ├ avl
 │  │  ├ AVLCanvas.jsx
 │  │  ├ AVLControls.jsx
 │  │  ├ AVLExplanation.jsx
 │  │  ├ AVLInfo.jsx
 │  │  ├ AVLNode.jsx
 │  │  └ avlEngine.js
 │  └ ui
 │     ├ button.jsx
 │     ├ input.jsx
 │     ├ slider.jsx
 │     └ tabs.jsx
 │
 ├ pages
 │  └ AVLVisualizer.jsx
 │
 ├ App.jsx
 ├ main.jsx
 └ index.css
```

---

## ▶️ Running the Project Locally

Clone the repository:

```
git clone https://github.com/BattuNarayana/avl-visualizer.git
cd avl-tree-visualizer
```

Install dependencies:

```
npm install
```

Run the development server:

```
npm run dev
```

Open the app in your browser:

```
http://localhost:5173
```

---

## 🌐 Deployment

The project can be easily deployed using platforms such as:

* **Vercel**
* **Netlify**
* **GitHub Pages**

---

## 🎯 Educational Purpose

This project is designed to help students and learners:

* Understand **AVL Tree balancing mechanisms**
* Visualize **tree rotations**
* Follow **step-by-step algorithm execution**

---

## 📜 License

This project is intended for **educational and learning purposes**.
