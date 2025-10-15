// class Node{
//     constructor(value){
//         this.value = value
//         this.left  = null
//         this.right = null
//     }
// }

// function isFullyBinaryTree(node){
//     if(!node) return true

//     if(!node.left && !node.right) return true

//     if(!node.left || !node.right) return false

//     return isFullyBinaryTree(node.left) && isFullyBinaryTree(node.right)
// }

// let root = new Node(1)
// root.left = new Node(2)
// root.right = new Node(3)
// root.left.left = new Node(4)
// root.left.right = new Node(5)
// root.right.left = new Node(6)
// // root.right.right = new Node(7)


// console.log("Fully BT:", isFullyBinaryTree(root))