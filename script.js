class balancedBst {
    constructor() {
        this.root = null;
    }

    insert(value) {
        this.root = this._insert(this.root, value);
    }

    _insert(node, value) {
        if (!node) {
            return { value, left: null, right: null };
        }
        if (value < node.value) {
            node.left = this._insert(node.left, value);
        } else if (value > node.value) {
            node.right = this._insert(node.right, value);
        }
        return node;
    }

    search(value) {
        return this._search(this.root, value);
    }

    _search(node, value) {
        if (!node || node.value === value) {
            return node;
        }
        if (value < node.value) {
            return this._search(node.left, value);
        } else {
            return this._search(node.right, value);
        }
    }
    delete(value) {
        this.root = this._delete(this.root, value);
    }

    _delete(node, value) {
        if (!node) {
            return null;
        }
        if (value < node.value) {
            node.left = this._delete(node.left, value);
        } else if (value > node.value) {
            node.right = this._delete(node.right, value);
        } else {
            // Node to delete found
            if (!node.left) {
                return node.right;
            }
            if (!node.right) {
                return node.left;
            }
            // Node with two children: Get the inorder successor (smallest in the right subtree)
            let minLargerNode = this._findMin(node.right);
            node.value = minLargerNode.value;
            node.right = this._delete(node.right, minLargerNode.value);
        }
        return node;
    }

}

function buildTree(values) {
    // Remove duplicates and sort
    const uniqueSorted = Array.from(new Set(values)).sort((a, b) => a - b);
    const bst = new balancedBst();
    function buildBalanced(arr) {
        if (arr.length === 0) return null;
        const mid = Math.floor(arr.length / 2);
        const node = { value: arr[mid], left: null, right: null };
        node.left = buildBalanced(arr.slice(0, mid));
        node.right = buildBalanced(arr.slice(mid + 1));
        return node;
    }
    bst.root = buildBalanced(uniqueSorted);
    return bst;
}

const bst = buildTree([1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324]);
console.log(bst);


const prettyPrint = (node, prefix = '', isLeft = true) => {
    if (node === null) {
        return;
    }
    if (node.right !== null) {
        prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
    }
    console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.value}`);
    if (node.left !== null) {
        prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
    }
};

// To print the balanced built tree:
prettyPrint(bst.root);

//traverse the tree 
// pre order , in order , post order 

const preOrder = (node) => {
    if (node) {
        console.log(node.value);
        preOrder(node.left);
        preOrder(node.right);
    }
};

const inOrder = (node) => {
    if (node) {
        inOrder(node.left);
        console.log(node.value);
        inOrder(node.right);
    }
};

const postOrder = (node) => {
    if (node) {
        postOrder(node.left);
        postOrder(node.right);
        console.log(node.value);
    }
};

// To traverse the tree:
console.log("Pre-order traversal:");
preOrder(bst.root);
console.log("In-order traversal:");
inOrder(bst.root);
console.log("Post-order traversal:");
postOrder(bst.root);
