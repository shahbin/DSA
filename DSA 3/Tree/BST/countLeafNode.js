class Node{
    constructor(value){
        this.value = value
        this.left  = null
        this.right = null
    }
}

// function countLeafNode(root){
//     if(root === null) return 0

//     if(root.left === null && root.right === null) return 1

//     return countLeafNode(root.left) + countLeafNode(root.right)
// }


//LeafNode-sum

function sumOfLeaf(root){
    if(root === null) return 0

    if(root.left === null && root.right === null) return root.value

    return sumOfLeaf(root.left) + sumOfLeaf(root.right)
}

let root = new Node(10);
root.left = new Node(5);
root.right = new Node(15);
root.left.left = new Node(4);
root.left.right = new Node(6);
root.right.right = new Node(16);
root.right.left = new Node(14)
console.log(sumOfLeaf(root))