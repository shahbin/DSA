class Node{
    constructor(value){
        this.value = value
        this.left  = null
        this.right = null
    }
}

function getDepth(node,target){
    if(!node) return -1

    if(node.value === target) return 0

    let left = getDepth(node.left,target)
    if(left !== -1) return left+1

    let right = getDepth(node.right,target)
    if(right !== -1) return right+1

    return -1
}






let root = new Node(10)
root.left = new Node(5)
root.right = new Node(15)
root.left.left = new Node(3)
root.left.right = new Node(7)
root.right.right = new Node(20)

console.log(getDepth(root, 3)) 
console.log(getDepth(root, 7))  
console.log(getDepth(root, 15))
console.log(getDepth(root, 20))