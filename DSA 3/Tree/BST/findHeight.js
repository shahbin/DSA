class Node{
    constructor(value){
        this.value = value
        this.left  = null
        this.right = null
    }
}

function height(root){
    if(root == null) return -1

    let left = height(root.left)
    let right = height(root.right)

    return Math.max(left,right)+1
}



let root=new Node(0)
root.left=new Node(10)
root.right=new Node(10)
root.left.left=new Node(10)
root.left.right=new Node(10)
root.right.left=new Node(10)
root.right.left.left=new Node(10)
console.log(height(root))