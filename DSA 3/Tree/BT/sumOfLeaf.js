class Node{
    constructor(value){
        this.value = value
        this.left  = null
        this.right = null
    }
}

function sumOfLeaf(node){
    if(!node)return 0

    if(!node.left && !node.right) return node.value

    return sumOfLeaf(node.left) + sumOfLeaf(node.right)
}

let root=new Node(10)
root.left=new Node(20)
root.right=new Node(30)
root.left.left=new Node(40)
root.left.right=new Node(50)
root.right.left=new Node(60)
root.right.right=new Node(100)
console.log(sumOfLeaf(root))