class Node{
    constructor(value){
        this.value = value
        this.left  = null
        this.right = null
    }
}

function finding(root){
    const depth = findDepth(root)

    return isPerfect(root,depth,1)
}

function findDepth(node){
    let depth = 0
    while(node){
        depth++
        node = node.left
    }
    return depth
}

function isPerfect(node, depth, level = 1){
    if(node === null) return false

    if(node.left === null && node.right === null) return depth === level

    if(node.left === null || node.right === null) return false

    return (
        isPerfect(node.left,depth,level+1) &&
        isPerfect(node.right,depth,level+1)
    )
}

// Perfect tree of height 3
let root1 = new Node(1);
root1.left = new Node(2);
root1.right = new Node(3);
root1.left.left = new Node(4);
root1.left.right = new Node(5);
root1.right.left = new Node(6);
root1.right.right = new Node(7);
console.log(finding(root1));


// Not perfect: one branch shorter
// let root2 = new Node(1);
// root2.left = new Node(2);
// root2.right = new Node(3);
// root2.left.left = new Node(4);
// console.log(finding(root2)); 