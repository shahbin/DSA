class Node{
    constructor(value){
        this.value = value
        this.left  = null
        this.right = null
    }
}

function kthSmallest(root,k){
    let arr = []
    function traversal(node){
        if(!node)return

        traversal(node.left)
        arr.push(node.value)
        traversal(node.right)
    }
    traversal(root)

    arr.sort((a,b)=>a-b)
    return arr[k-1]
}

let root = new Node(5);
root.left = new Node(3);
root.right = new Node(7);
root.left.left = new Node(2);
root.left.right = new Node(4);
root.right.right = new Node(8);

console.log(kthSmallest(root, 3))