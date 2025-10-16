class Node{
    constructor(value){
        this.value = value
        this.left  = null
        this.right = null
    }
}

function isBst(node,min=-Infinity,max=Infinity){
    if(!node) return true

    if(node.value <= min || node.value >= max) return false

    return isBst(node.left,min,node.value) && isBst(node.right,node.value,max)
}

let root = new Node(10);
root.left = new Node(5);
root.right = new Node(15);
root.left.left = new Node(4);
root.left.right = new Node(6);
root.right.right = new Node(16);
root.right.left = new Node(14)
console.log(isBst(root))