class Node{
    constructor(value){
        this.value = value
        this.left  = null
        this.right = null
    }
}


function findSmallest(root,k){
    let result = null
    let count = 0

    function inOrder(node){
        if(!node || result !== null) return

        inOrder(node.left)
        count++

        if(count === k){
            result = node.value
            return
        }

        inOrder(node.right)
    }
    inOrder(root)
    return result
}

let root = new Node(5);
root.left = new Node(3);
root.right = new Node(7);
root.left.left = new Node(2);
root.left.right = new Node(4);
root.right.left = new Node(6);
root.right.right = new Node(8);

console.log(findSmallest(root, 3)); // Output: 4
