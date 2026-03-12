// Pure AVL Tree logic with step-by-step tracking for visualization

class AVLNode {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
    this.height = 1;
    this.x = 0;
    this.y = 0;
    this.id = `node-${value}-${Date.now()}`;
  }
}

function height(node) {
  return node ? node.height : 0;
}

function balanceFactor(node) {
  return node ? height(node.left) - height(node.right) : 0;
}

function updateHeight(node) {
  if (node) {
    node.height = 1 + Math.max(height(node.left), height(node.right));
  }
}

function rightRotate(y, steps) {
  const x = y.left;
  const T2 = x.right;

  steps.push({
    type: "rotation",
    rotationType: "Right (LL)",
    pivot: x.value,
    around: y.value,
    description: `Right rotation: Node ${x.value} moves up, node ${y.value} moves down-right. This fixes the left-heavy imbalance.`,
    highlightNodes: [x.value, y.value],
  });

  x.right = y;
  y.left = T2;
  updateHeight(y);
  updateHeight(x);
  return x;
}

function leftRotate(x, steps) {
  const y = x.right;
  const T2 = y.left;

  steps.push({
    type: "rotation",
    rotationType: "Left (RR)",
    pivot: y.value,
    around: x.value,
    description: `Left rotation: Node ${y.value} moves up, node ${x.value} moves down-left. This fixes the right-heavy imbalance.`,
    highlightNodes: [y.value, x.value],
  });

  y.left = x;
  x.right = T2;
  updateHeight(x);
  updateHeight(y);
  return y;
}

export function insertNode(root, value, steps = []) {
  if (!root) {
    steps.push({
      type: "insert",
      value,
      description: `Inserted node ${value} as a new leaf.`,
      highlightNodes: [value],
    });
    return new AVLNode(value);
  }

  if (value < root.value) {
    steps.push({
      type: "traverse",
      value,
      current: root.value,
      direction: "left",
      description: `${value} < ${root.value}, so we go left.`,
      highlightNodes: [root.value],
    });
    root.left = insertNode(root.left, value, steps);
  } else if (value > root.value) {
    steps.push({
      type: "traverse",
      value,
      current: root.value,
      direction: "right",
      description: `${value} > ${root.value}, so we go right.`,
      highlightNodes: [root.value],
    });
    root.right = insertNode(root.right, value, steps);
  } else {
    steps.push({
      type: "duplicate",
      value,
      description: `Node ${value} already exists. Skipping.`,
      highlightNodes: [root.value],
    });
    return root;
  }

  updateHeight(root);
  const bf = balanceFactor(root);

  steps.push({
    type: "balance-check",
    node: root.value,
    balanceFactor: bf,
    description: `Checking balance at node ${root.value}: balance factor = ${bf}${Math.abs(bf) > 1 ? " ⚠️ UNBALANCED!" : " ✓ balanced."}`,
    highlightNodes: [root.value],
  });

  // Left Left
  if (bf > 1 && value < root.left.value) {
    steps.push({
      type: "case",
      case: "Left-Left (LL)",
      description: `Left-Left case detected at node ${root.value}. A single right rotation will fix this.`,
      highlightNodes: [root.value, root.left.value],
    });
    return rightRotate(root, steps);
  }

  // Right Right
  if (bf < -1 && value > root.right.value) {
    steps.push({
      type: "case",
      case: "Right-Right (RR)",
      description: `Right-Right case detected at node ${root.value}. A single left rotation will fix this.`,
      highlightNodes: [root.value, root.right.value],
    });
    return leftRotate(root, steps);
  }

  // Left Right
  if (bf > 1 && value > root.left.value) {
    steps.push({
      type: "case",
      case: "Left-Right (LR)",
      description: `Left-Right case detected at node ${root.value}. First a left rotation on ${root.left.value}, then a right rotation on ${root.value}.`,
      highlightNodes: [root.value, root.left.value],
    });
    root.left = leftRotate(root.left, steps);
    return rightRotate(root, steps);
  }

  // Right Left
  if (bf < -1 && value < root.right.value) {
    steps.push({
      type: "case",
      case: "Right-Left (RL)",
      description: `Right-Left case detected at node ${root.value}. First a right rotation on ${root.right.value}, then a left rotation on ${root.value}.`,
      highlightNodes: [root.value, root.right.value],
    });
    root.right = rightRotate(root.right, steps);
    return leftRotate(root, steps);
  }

  return root;
}

function minValueNode(node) {
  let current = node;
  while (current.left) current = current.left;
  return current;
}

export function deleteNode(root, value, steps = []) {
  if (!root) {
    steps.push({
      type: "not-found",
      value,
      description: `Node ${value} not found in the tree.`,
      highlightNodes: [],
    });
    return root;
  }

  if (value < root.value) {
    steps.push({
      type: "traverse",
      value,
      current: root.value,
      direction: "left",
      description: `${value} < ${root.value}, searching left subtree.`,
      highlightNodes: [root.value],
    });
    root.left = deleteNode(root.left, value, steps);
  } else if (value > root.value) {
    steps.push({
      type: "traverse",
      value,
      current: root.value,
      direction: "right",
      description: `${value} > ${root.value}, searching right subtree.`,
      highlightNodes: [root.value],
    });
    root.right = deleteNode(root.right, value, steps);
  } else {
    steps.push({
      type: "found",
      value,
      description: `Found node ${value}. Proceeding to delete.`,
      highlightNodes: [value],
    });

    if (!root.left || !root.right) {
      const temp = root.left || root.right;
      if (!temp) {
        steps.push({
          type: "delete-leaf",
          value,
          description: `Node ${value} is a leaf node. Simply removing it.`,
          highlightNodes: [],
        });
        root = null;
      } else {
        steps.push({
          type: "delete-one-child",
          value,
          replacement: temp.value,
          description: `Node ${value} has one child (${temp.value}). Replacing with its child.`,
          highlightNodes: [temp.value],
        });
        root = temp;
      }
    } else {
      const successor = minValueNode(root.right);
      steps.push({
        type: "delete-two-children",
        value,
        successor: successor.value,
        description: `Node ${value} has two children. Replacing with in-order successor ${successor.value}.`,
        highlightNodes: [value, successor.value],
      });
      root.value = successor.value;
      root.id = `node-${successor.value}-${Date.now()}`;
      root.right = deleteNode(root.right, successor.value, steps);
    }
  }

  if (!root) return root;

  updateHeight(root);
  const bf = balanceFactor(root);

  steps.push({
    type: "balance-check",
    node: root.value,
    balanceFactor: bf,
    description: `Checking balance at node ${root.value}: balance factor = ${bf}${Math.abs(bf) > 1 ? " ⚠️ UNBALANCED!" : " ✓ balanced."}`,
    highlightNodes: [root.value],
  });

  if (bf > 1 && balanceFactor(root.left) >= 0) {
    steps.push({ type: "case", case: "Left-Left (LL)", description: `LL case at ${root.value}. Right rotation needed.`, highlightNodes: [root.value] });
    return rightRotate(root, steps);
  }
  if (bf > 1 && balanceFactor(root.left) < 0) {
    steps.push({ type: "case", case: "Left-Right (LR)", description: `LR case at ${root.value}. Left-Right double rotation needed.`, highlightNodes: [root.value] });
    root.left = leftRotate(root.left, steps);
    return rightRotate(root, steps);
  }
  if (bf < -1 && balanceFactor(root.right) <= 0) {
    steps.push({ type: "case", case: "Right-Right (RR)", description: `RR case at ${root.value}. Left rotation needed.`, highlightNodes: [root.value] });
    return leftRotate(root, steps);
  }
  if (bf < -1 && balanceFactor(root.right) > 0) {
    steps.push({ type: "case", case: "Right-Left (RL)", description: `RL case at ${root.value}. Right-Left double rotation needed.`, highlightNodes: [root.value] });
    root.right = rightRotate(root.right, steps);
    return leftRotate(root, steps);
  }

  return root;
}

export function searchNode(root, value, steps = []) {
  if (!root) {
    steps.push({
      type: "not-found",
      value,
      description: `Node ${value} not found in the tree.`,
      highlightNodes: [],
    });
    return false;
  }
  if (value === root.value) {
    steps.push({
      type: "found",
      value,
      description: `Found node ${value}!`,
      highlightNodes: [value],
    });
    return true;
  }
  if (value < root.value) {
    steps.push({
      type: "traverse",
      value,
      current: root.value,
      direction: "left",
      description: `${value} < ${root.value}, searching left.`,
      highlightNodes: [root.value],
    });
    return searchNode(root.left, value, steps);
  }
  steps.push({
    type: "traverse",
    value,
    current: root.value,
    direction: "right",
    description: `${value} > ${root.value}, searching right.`,
    highlightNodes: [root.value],
  });
  return searchNode(root.right, value, steps);
}

// Compute x,y positions for rendering
export function computePositions(root, x = 500, y = 60, xGap = 180, depth = 0) {
  if (!root) return [];
  root.x = x;
  root.y = y;

  const nextGap = Math.max(xGap * 0.6, 40);
  const nodes = [root];

  if (root.left) {
    nodes.push(...computePositions(root.left, x - xGap, y + 80, nextGap, depth + 1));
  }
  if (root.right) {
    nodes.push(...computePositions(root.right, x + xGap, y + 80, nextGap, depth + 1));
  }

  return nodes;
}

// Get edges for rendering
export function computeEdges(root) {
  if (!root) return [];
  const edges = [];
  if (root.left) {
    edges.push({ from: root, to: root.left });
    edges.push(...computeEdges(root.left));
  }
  if (root.right) {
    edges.push({ from: root, to: root.right });
    edges.push(...computeEdges(root.right));
  }
  return edges;
}

export function getBalanceFactor(node) {
  return balanceFactor(node);
}

export function cloneTree(node) {
  if (!node) return null;
  const newNode = new AVLNode(node.value);
  newNode.height = node.height;
  newNode.id = node.id;
  newNode.left = cloneTree(node.left);
  newNode.right = cloneTree(node.right);
  return newNode;
}